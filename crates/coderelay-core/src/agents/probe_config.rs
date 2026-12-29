//! Resolve only the native configuration values needed by model discovery.
use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

use serde_json::Value;

use crate::host::{FileSystem, Platform};

#[derive(Debug, Clone)]
pub struct ModelProbeContext {
    pub cwd: Option<PathBuf>,
    pub extra_args: Vec<String>,
    pub environment: BTreeMap<String, String>,
    pub platform: Platform,
}

impl Default for ModelProbeContext {
    fn default() -> Self {
        Self {
            cwd: None,
            extra_args: Vec::new(),
            environment: BTreeMap::new(),
            platform: Platform::current(),
        }
    }
}

// Accept the same separate-value and --flag=value forms used in extraArgs.
fn arg_values<'a>(args: &'a [String], long: &str, short: Option<&str>) -> Vec<&'a str> {
    let mut values = Vec::new();
    let mut args = args.iter();
    while let Some(arg) = args.next() {
        if arg == "--" {
            break;
        }
        if arg == long || short == Some(arg.as_str()) {
            if let Some(value) = args.next() {
                values.push(value.as_str());
            }
        } else if let Some(value) = arg.strip_prefix(&format!("{long}=")) {
            values.push(value);
        } else if let Some(short) = short
            && let Some(value) = arg.strip_prefix(short).filter(|value| !value.is_empty())
        {
            values.push(value.strip_prefix('=').unwrap_or(value));
        }
    }
    values
}

fn absolute_from(base: &Path, value: &str) -> PathBuf {
    let path = Path::new(value);
    if path.is_absolute() {
        path.to_path_buf()
    } else {
        base.join(path)
    }
}

fn read_optional(fs: &dyn FileSystem, path: &Path) -> Result<Option<String>, String> {
    match fs.read_to_string(path) {
        Ok(text) => Ok(Some(text)),
        Err(error) if error.is_not_found() => Ok(None),
        Err(error) => Err(error.to_string()),
    }
}

fn read_toml(fs: &dyn FileSystem, path: &Path) -> Result<toml::Value, String> {
    let Some(text) = read_optional(fs, path)? else {
        return Ok(toml::Value::Table(Default::default()));
    };
    toml::from_str(&text).map_err(|error| format!("{}: {error}", path.display()))
}

fn project_root(fs: &dyn FileSystem, cwd: &Path, markers: &[String]) -> PathBuf {
    cwd.ancestors()
        .find(|dir| {
            markers.iter().any(|marker| {
                let path = dir.join(marker);
                fs.read_dir(&path).is_ok() || fs.read_to_string(&path).is_ok()
            })
        })
        .unwrap_or(cwd)
        .to_path_buf()
}

#[derive(Default)]
pub(super) struct CodexModelConfig {
    pub model: Option<String>,
    pub catalog: Option<PathBuf>,
}

impl CodexModelConfig {
    fn overlay(&mut self, value: &toml::Value, base: &Path) {
        if let Some(model) = value.get("model").and_then(toml::Value::as_str) {
            self.model = Some(model.to_owned());
        }
        if let Some(catalog) = value
            .get("model_catalog_json")
            .and_then(toml::Value::as_str)
            && !catalog.trim().is_empty()
        {
            self.catalog = Some(absolute_from(base, catalog));
        }
    }
}

pub(super) fn codex_model_config(
    fs: &dyn FileSystem,
    config_dir: &Path,
    context: &ModelProbeContext,
) -> Result<CodexModelConfig, String> {
    let user = read_toml(fs, &config_dir.join("config.toml"))?;
    let mut config = CodexModelConfig::default();
    if context.platform != Platform::Win32 {
        config.overlay(
            &read_toml(fs, Path::new("/etc/codex/config.toml"))?,
            Path::new("/etc/codex"),
        );
    }
    config.overlay(&user, config_dir);

    let profile = arg_values(&context.extra_args, "--profile", Some("-p"))
        .last()
        .copied()
        .or_else(|| user.get("profile").and_then(toml::Value::as_str));
    if let Some(profile) = profile {
        if profile.is_empty()
            || !profile
                .chars()
                .all(|ch| ch.is_ascii_alphanumeric() || ch == '-' || ch == '_')
        {
            return Err("invalid Codex profile name".to_owned());
        }
        let file = config_dir.join(format!("{profile}.config.toml"));
        if let Some(text) = read_optional(fs, &file)? {
            config.overlay(
                &toml::from_str(&text).map_err(|_| format!("invalid Codex profile: {profile}"))?,
                config_dir,
            );
        } else if let Some(legacy) = user
            .get("profiles")
            .and_then(|profiles| profiles.get(profile))
        {
            // Older Codex releases store named profiles inside config.toml.
            config.overlay(legacy, config_dir);
        } else {
            return Err(format!("Codex profile not found: {profile}"));
        }
    }

    let cwd = context.cwd.as_ref().map(|cwd| {
        arg_values(&context.extra_args, "--cd", Some("-C"))
            .last()
            .map(|value| absolute_from(cwd, value))
            .unwrap_or_else(|| cwd.clone())
    });
    if let Some(cwd) = &cwd {
        let markers = user
            .get("project_root_markers")
            .and_then(toml::Value::as_array)
            .map(|values| {
                values
                    .iter()
                    .filter_map(toml::Value::as_str)
                    .map(str::to_owned)
                    .collect()
            })
            .unwrap_or_else(|| vec![".git".to_owned()]);
        let root = project_root(fs, cwd, &markers);
        let trust = cwd
            .ancestors()
            .take_while(|dir| dir.starts_with(&root))
            .find_map(|dir| {
                user.get("projects")?
                    .get(dir.to_string_lossy().as_ref())?
                    .get("trust_level")?
                    .as_str()
            });
        if trust == Some("trusted") {
            let mut dirs = Vec::new();
            for dir in cwd.ancestors() {
                dirs.push(dir);
                if dir == root {
                    break;
                }
            }
            for dir in dirs.into_iter().rev() {
                let base = dir.join(".codex");
                if base != config_dir {
                    config.overlay(&read_toml(fs, &base.join("config.toml"))?, &base);
                }
            }
        }
    }
    let override_base = cwd.as_deref().unwrap_or(config_dir);
    for assignment in arg_values(&context.extra_args, "--config", Some("-c")) {
        let Some((key, raw)) = assignment.split_once('=') else {
            continue;
        };
        if !matches!(key.trim(), "model" | "model_catalog_json") {
            continue;
        }
        let value = toml::from_str::<toml::Table>(&format!("value = {raw}"))
            .ok()
            .and_then(|mut table| table.remove("value"))
            .unwrap_or_else(|| toml::Value::String(raw.to_owned()));
        config.overlay(
            &toml::Value::Table(toml::Table::from_iter([(key.trim().to_owned(), value)])),
            override_base,
        );
    }
    if let Some(model) = arg_values(&context.extra_args, "--model", Some("-m")).last() {
        config.model = Some((*model).to_owned());
    }
    Ok(config)
}

fn merge_json(base: &mut Value, overlay: Value) {
    match (base, overlay) {
        (Value::Object(base), Value::Object(overlay)) => {
            for (key, value) in overlay {
                merge_json(base.entry(key).or_insert(Value::Null), value);
            }
        }
        (base, overlay) => *base = overlay,
    }
}

fn merge_settings(fs: &dyn FileSystem, path: &Path, settings: &mut Value) -> Result<(), String> {
    if let Some(text) = read_optional(fs, path)? {
        let value: Value =
            serde_json::from_str(&text).map_err(|error| format!("{}: {error}", path.display()))?;
        if !value.is_object() {
            return Err(format!("{}: expected settings object", path.display()));
        }
        merge_json(settings, value);
    }
    Ok(())
}

pub(super) fn claude_model_config(
    fs: &dyn FileSystem,
    config_dir: &Path,
    context: &ModelProbeContext,
) -> Result<Value, String> {
    let mut settings = serde_json::json!({});
    let sources = arg_values(&context.extra_args, "--setting-sources", None);
    let enabled = |source: &str| {
        sources
            .last()
            .is_none_or(|sources| sources.split(',').any(|s| s.trim() == source))
    };
    if enabled("user") {
        merge_settings(fs, &config_dir.join("settings.json"), &mut settings)?;
    }
    if let Some(cwd) = &context.cwd {
        if enabled("project") {
            merge_settings(fs, &cwd.join(".claude/settings.json"), &mut settings)?;
        }
        if enabled("local") {
            merge_settings(fs, &cwd.join(".claude/settings.local.json"), &mut settings)?;
            let root = project_root(fs, cwd, &[".git".to_owned()]);
            if context.platform != Platform::Win32 && root != *cwd {
                merge_settings(fs, &root.join(".claude/settings.local.json"), &mut settings)?;
            }
        }
    }
    for extra in arg_values(&context.extra_args, "--settings", None) {
        if extra.trim_start().starts_with('{') {
            let value: Value = serde_json::from_str(extra).map_err(|error| error.to_string())?;
            merge_json(&mut settings, value);
        } else {
            let file = absolute_from(context.cwd.as_deref().unwrap_or(config_dir), extra);
            merge_settings(fs, &file, &mut settings)?;
        }
    }
    let managed_dir = match context.platform {
        Platform::Darwin => PathBuf::from("/Library/Application Support/ClaudeCode"),
        Platform::Linux => PathBuf::from("/etc/claude-code"),
        Platform::Win32 => PathBuf::from("C:/Program Files/ClaudeCode"),
    };
    merge_settings(
        fs,
        &managed_dir.join("managed-settings.json"),
        &mut settings,
    )?;
    let fragments = managed_dir.join("managed-settings.d");
    match fs.read_dir(&fragments) {
        Ok(mut files) => {
            files.sort();
            for file in files
                .into_iter()
                .filter(|file| !file.starts_with('.') && file.ends_with(".json"))
            {
                merge_settings(fs, &fragments.join(file), &mut settings)?;
            }
        }
        Err(error) if error.is_not_found() => {}
        Err(error) => return Err(error.to_string()),
    }
    let mut environment =
        serde_json::to_value(&context.environment).map_err(|error| error.to_string())?;
    if let Some(env) = settings.get("env") {
        merge_json(&mut environment, env.clone());
    }
    let model = arg_values(&context.extra_args, "--model", None)
        .last()
        .map(|value| (*value).to_owned())
        .or_else(|| {
            environment
                .get("ANTHROPIC_MODEL")
                .and_then(Value::as_str)
                .map(str::to_owned)
        })
        .or_else(|| {
            settings
                .get("model")
                .and_then(Value::as_str)
                .map(str::to_owned)
        })
        .or_else(|| {
            environment
                .get("ANTHROPIC_DEFAULT_MODEL")
                .and_then(Value::as_str)
                .map(str::to_owned)
        });
    if let Some(model) = model {
        settings["model"] = Value::String(model);
    }
    settings["env"] = environment;
    Ok(settings)
}
