pub mod catalog;
pub mod invocation;
pub mod permissions;
mod probe_config;
pub mod probes;
pub use probe_config::ModelProbeContext;
pub mod types;

pub use catalog::{
    TargetSelection, compare_targets, probe_model_catalog, to_route_candidates,
    validate_explicit_target,
};
pub use invocation::{PromptBuildOptions, build_prompt_args};
pub use permissions::{
    CliPermissions, DEFAULT_PERMISSION_ID, DEFAULT_PERMISSION_SCAN_TIMEOUT, PermissionOption,
    permission_args, permission_options, permission_provider, scan_agent_permissions,
    scan_permissions,
};
pub use probes::{
    ClaudeModelProbe, CodexModelProbe, ModelProbe, ModelProbeRegistry, ModelProbeRoots,
    OmpModelProbe, PiModelProbe, create_model_probes,
};
pub use types::{
    CliCapabilities, ModelCatalog, ModelOption, ProbeDisplay, ProbeDisplayStatus, ProbeResult,
    ProbedModel, capabilities_for,
};
