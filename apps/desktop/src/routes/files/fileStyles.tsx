import type { ComponentType } from "react";

import {
  Bird,
  BracketsAngle,
  BracketsCurly,
  Coffee,
  Diamond,
  File,
  FileArchive,
  FileAudio,
  FileC,
  FileCode,
  FileCpp,
  FileCSharp,
  FileCss,
  FileCsv,
  FileDoc,
  FileHtml,
  FileImage,
  FileIni,
  FileJs,
  FileJsx,
  FileLock,
  FileMd,
  FilePdf,
  FilePpt,
  FilePy,
  FileRs,
  FileSql,
  FileSvg,
  FileTs,
  FileTsx,
  FileTxt,
  FileVideo,
  FileVue,
  FileXls,
  Flame,
  GitBranch,
  Graph,
  Key,
  ListDashes,
  Path,
  ShippingContainer,
  SlidersHorizontal,
  TerminalWindow,
  type IconProps as PhosphorIconProps,
} from "@phosphor-icons/react";

export type FileGlyphProps = Pick<PhosphorIconProps, "size" | "weight" | "className"> & {
  "aria-hidden"?: boolean;
  "data-file-semantic"?: FileSemanticKind;
};

export type FileGlyphComponent = ComponentType<FileGlyphProps>;

/**
 * Custom Go file glyph aligned with Phosphor's 256×256 duotone File* icon geometry.
 */
function FileGoGlyph({ size = 14, className = "", ...rest }: FileGlyphProps) {
  return (
    <svg
      {...rest}
      aria-hidden="true"
      className={className}
      fill="currentColor"
      height={size}
      viewBox="0 0 256 256"
      width={size}
    >
      <path d="M208,88H152V32Z" opacity="0.2" />
      <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40v72a8,8,0,0,0,16,0V40h88V88a8,8,0,0,0,8,8h48V216H176a8,8,0,0,0,0,16h24a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160Z" />
      <path
        d="M90,160a24,24,0,1,0,0,32V178H72"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <ellipse
        cx="134"
        cy="176"
        fill="none"
        rx="20"
        ry="24"
        stroke="currentColor"
        strokeWidth="16"
      />
    </svg>
  );
}

export const FILE_SEMANTIC_KINDS = [
  "default",
  "html",
  "css",
  "markdown",
  "docs",
  "route",
  "js",
  "jsx",
  "ts",
  "tsx",
  "go",
  "python",
  "rust",
  "vue",
  "svelte",
  "c",
  "cpp",
  "csharp",
  "java",
  "kotlin",
  "swift",
  "ruby",
  "php",
  "sql",
  "graphql",
  "json",
  "yaml",
  "toml",
  "xml",
  "shell",
  "docker",
  "git",
  "env",
  "lock",
  "config",
  "svg",
  "image",
  "audio",
  "video",
  "pdf",
  "csv",
  "spreadsheet",
  "presentation",
  "archive",
  "text",
  "code",
] as const;
export type FileSemanticKind = (typeof FILE_SEMANTIC_KINDS)[number];

export function isFileSemanticKind(value: unknown): value is FileSemanticKind {
  return (FILE_SEMANTIC_KINDS as readonly unknown[]).includes(value);
}

export interface FileSemanticMeta {
  readonly kind: FileSemanticKind;
  readonly extensions: readonly string[];
  readonly fileNames: readonly string[];
  readonly colorClass: string;
  readonly icon: FileGlyphComponent;
}

export const FILE_SEMANTIC_TABLE: Readonly<Record<FileSemanticKind, FileSemanticMeta>> =
  Object.freeze({
    default: Object.freeze({
      kind: "default",
      extensions: Object.freeze([]),
      fileNames: Object.freeze([]),
      colorClass: "text-muted",
      icon: File,
    }),
    html: Object.freeze({
      kind: "html",
      extensions: Object.freeze(["html", "htm", "xhtml"]),
      fileNames: Object.freeze([]),
      colorClass: "text-rose-600 dark:text-rose-400",
      icon: FileHtml,
    }),
    css: Object.freeze({
      kind: "css",
      extensions: Object.freeze(["css", "scss", "sass", "less", "styl", "pcss", "postcss"]),
      fileNames: Object.freeze([]),
      colorClass: "text-pink-600 dark:text-pink-400",
      icon: FileCss,
    }),
    markdown: Object.freeze({
      kind: "markdown",
      extensions: Object.freeze(["md", "mdx", "markdown", "mdoc"]),
      fileNames: Object.freeze([]),
      colorClass: "text-indigo-500 dark:text-indigo-400",
      icon: FileMd,
    }),
    docs: Object.freeze({
      kind: "docs",
      extensions: Object.freeze(["doc", "docx", "rtf", "odt", "rst", "adoc", "asciidoc"]),
      fileNames: Object.freeze([
        "docs",
        "doc",
        "readme",
        "changelog",
        "contributing",
        "license",
        "copying",
        "authors",
        "notice",
        "codeowners",
      ]),
      colorClass: "text-purple-600 dark:text-purple-400",
      icon: FileDoc,
    }),
    route: Object.freeze({
      kind: "route",
      extensions: Object.freeze([]),
      fileNames: Object.freeze(["routes", "route", "router"]),
      colorClass: "text-indigo-600 dark:text-indigo-400",
      icon: Path,
    }),
    js: Object.freeze({
      kind: "js",
      extensions: Object.freeze(["js", "mjs", "cjs"]),
      fileNames: Object.freeze([]),
      colorClass: "text-amber-600 dark:text-amber-400",
      icon: FileJs,
    }),
    jsx: Object.freeze({
      kind: "jsx",
      extensions: Object.freeze(["jsx"]),
      fileNames: Object.freeze([]),
      colorClass: "text-amber-500 dark:text-amber-300",
      icon: FileJsx,
    }),
    ts: Object.freeze({
      kind: "ts",
      extensions: Object.freeze(["ts", "mts", "cts"]),
      fileNames: Object.freeze([]),
      colorClass: "text-sky-600 dark:text-sky-400",
      icon: FileTs,
    }),
    tsx: Object.freeze({
      kind: "tsx",
      extensions: Object.freeze(["tsx"]),
      fileNames: Object.freeze([]),
      colorClass: "text-cyan-600 dark:text-cyan-400",
      icon: FileTsx,
    }),
    go: Object.freeze({
      kind: "go",
      extensions: Object.freeze(["go"]),
      fileNames: Object.freeze(["go.mod", "go.sum", "go.work", "go.work.sum"]),
      colorClass: "text-cyan-600 dark:text-cyan-400",
      icon: FileGoGlyph,
    }),
    python: Object.freeze({
      kind: "python",
      extensions: Object.freeze(["py", "pyi", "pyw", "ipynb"]),
      fileNames: Object.freeze(["pipfile"]),
      colorClass: "text-emerald-600 dark:text-emerald-400",
      icon: FilePy,
    }),
    rust: Object.freeze({
      kind: "rust",
      extensions: Object.freeze(["rs"]),
      fileNames: Object.freeze([]),
      colorClass: "text-orange-600 dark:text-orange-400",
      icon: FileRs,
    }),
    vue: Object.freeze({
      kind: "vue",
      extensions: Object.freeze(["vue"]),
      fileNames: Object.freeze([]),
      colorClass: "text-emerald-500 dark:text-emerald-400",
      icon: FileVue,
    }),
    svelte: Object.freeze({
      kind: "svelte",
      extensions: Object.freeze(["svelte"]),
      fileNames: Object.freeze([]),
      colorClass: "text-orange-600 dark:text-orange-400",
      icon: Flame,
    }),
    c: Object.freeze({
      kind: "c",
      extensions: Object.freeze(["c", "h"]),
      fileNames: Object.freeze([]),
      colorClass: "text-blue-600 dark:text-blue-400",
      icon: FileC,
    }),
    cpp: Object.freeze({
      kind: "cpp",
      extensions: Object.freeze(["cpp", "cc", "cxx", "hpp", "hh", "hxx"]),
      fileNames: Object.freeze([]),
      colorClass: "text-blue-700 dark:text-blue-400",
      icon: FileCpp,
    }),
    csharp: Object.freeze({
      kind: "csharp",
      extensions: Object.freeze(["cs", "csx"]),
      fileNames: Object.freeze([]),
      colorClass: "text-violet-600 dark:text-violet-400",
      icon: FileCSharp,
    }),
    java: Object.freeze({
      kind: "java",
      extensions: Object.freeze(["java", "jar", "gradle", "groovy"]),
      fileNames: Object.freeze([]),
      colorClass: "text-red-600 dark:text-red-400",
      icon: Coffee,
    }),
    kotlin: Object.freeze({
      kind: "kotlin",
      extensions: Object.freeze(["kt", "kts"]),
      fileNames: Object.freeze([]),
      colorClass: "text-violet-600 dark:text-violet-400",
      icon: Diamond,
    }),
    swift: Object.freeze({
      kind: "swift",
      extensions: Object.freeze(["swift"]),
      fileNames: Object.freeze([]),
      colorClass: "text-orange-500 dark:text-orange-400",
      icon: Bird,
    }),
    ruby: Object.freeze({
      kind: "ruby",
      extensions: Object.freeze(["rb", "erb", "rake", "gemspec"]),
      fileNames: Object.freeze(["gemfile", "rakefile"]),
      colorClass: "text-rose-600 dark:text-rose-400",
      icon: Diamond,
    }),
    php: Object.freeze({
      kind: "php",
      extensions: Object.freeze(["php", "phtml"]),
      fileNames: Object.freeze([]),
      colorClass: "text-indigo-600 dark:text-indigo-400",
      icon: FileCode,
    }),
    sql: Object.freeze({
      kind: "sql",
      extensions: Object.freeze(["sql", "sqlite", "sqlite3", "db", "prisma"]),
      fileNames: Object.freeze([]),
      colorClass: "text-blue-600 dark:text-blue-400",
      icon: FileSql,
    }),
    graphql: Object.freeze({
      kind: "graphql",
      extensions: Object.freeze(["graphql", "gql"]),
      fileNames: Object.freeze([]),
      colorClass: "text-pink-600 dark:text-pink-400",
      icon: Graph,
    }),
    json: Object.freeze({
      kind: "json",
      extensions: Object.freeze(["json", "jsonc", "json5", "jsonl", "ndjson"]),
      fileNames: Object.freeze([]),
      colorClass: "text-yellow-600 dark:text-yellow-400",
      icon: BracketsCurly,
    }),
    yaml: Object.freeze({
      kind: "yaml",
      extensions: Object.freeze(["yaml", "yml"]),
      fileNames: Object.freeze([]),
      colorClass: "text-purple-600 dark:text-purple-400",
      icon: ListDashes,
    }),
    toml: Object.freeze({
      kind: "toml",
      extensions: Object.freeze(["toml"]),
      fileNames: Object.freeze([]),
      colorClass: "text-amber-700 dark:text-amber-300",
      icon: SlidersHorizontal,
    }),
    xml: Object.freeze({
      kind: "xml",
      extensions: Object.freeze(["xml", "plist", "xaml", "xsl", "xslt"]),
      fileNames: Object.freeze([]),
      colorClass: "text-orange-600 dark:text-orange-400",
      icon: BracketsAngle,
    }),
    shell: Object.freeze({
      kind: "shell",
      extensions: Object.freeze(["sh", "bash", "zsh", "fish", "ps1", "psm1", "bat", "cmd"]),
      fileNames: Object.freeze(["makefile", "justfile", "procfile"]),
      colorClass: "text-lime-600 dark:text-lime-400",
      icon: TerminalWindow,
    }),
    docker: Object.freeze({
      kind: "docker",
      extensions: Object.freeze(["dockerfile"]),
      fileNames: Object.freeze([
        "dockerfile",
        "docker-compose.yml",
        "docker-compose.yaml",
        "compose.yml",
        "compose.yaml",
        ".dockerignore",
      ]),
      colorClass: "text-sky-600 dark:text-sky-400",
      icon: ShippingContainer,
    }),
    git: Object.freeze({
      kind: "git",
      extensions: Object.freeze([]),
      fileNames: Object.freeze([
        ".gitignore",
        ".gitattributes",
        ".gitmodules",
        ".gitkeep",
        ".gitconfig",
      ]),
      colorClass: "text-orange-600 dark:text-orange-400",
      icon: GitBranch,
    }),
    env: Object.freeze({
      kind: "env",
      extensions: Object.freeze(["env"]),
      fileNames: Object.freeze([
        ".env",
        ".env.local",
        ".env.example",
        ".env.development",
        ".env.production",
        ".env.test",
        "env.local",
        "env.example",
      ]),
      colorClass: "text-amber-600 dark:text-amber-400",
      icon: Key,
    }),
    lock: Object.freeze({
      kind: "lock",
      extensions: Object.freeze(["lock", "lockb"]),
      fileNames: Object.freeze([
        "package-lock.json",
        "pnpm-lock.yaml",
        "yarn.lock",
        "bun.lock",
        "bun.lockb",
        "cargo.lock",
        "poetry.lock",
        "uv.lock",
        "gemfile.lock",
      ]),
      colorClass: "text-zinc-500 dark:text-zinc-400",
      icon: FileLock,
    }),
    config: Object.freeze({
      kind: "config",
      extensions: Object.freeze(["ini", "cfg", "conf", "properties", "editorconfig"]),
      fileNames: Object.freeze([
        ".editorconfig",
        ".npmrc",
        ".nvmrc",
        ".prettierrc",
        ".prettierignore",
        ".eslintignore",
        ".browserslistrc",
      ]),
      colorClass: "text-slate-600 dark:text-slate-400",
      icon: FileIni,
    }),
    svg: Object.freeze({
      kind: "svg",
      extensions: Object.freeze(["svg"]),
      fileNames: Object.freeze([]),
      colorClass: "text-amber-500 dark:text-amber-400",
      icon: FileSvg,
    }),
    image: Object.freeze({
      kind: "image",
      extensions: Object.freeze([
        "png",
        "jpg",
        "jpeg",
        "gif",
        "webp",
        "ico",
        "bmp",
        "avif",
        "tiff",
        "tif",
      ]),
      fileNames: Object.freeze([]),
      colorClass: "text-pink-600 dark:text-pink-400",
      icon: FileImage,
    }),
    audio: Object.freeze({
      kind: "audio",
      extensions: Object.freeze(["mp3", "wav", "ogg", "flac", "aac", "m4a"]),
      fileNames: Object.freeze([]),
      colorClass: "text-violet-600 dark:text-violet-400",
      icon: FileAudio,
    }),
    video: Object.freeze({
      kind: "video",
      extensions: Object.freeze(["mp4", "webm", "mov", "avi", "mkv"]),
      fileNames: Object.freeze([]),
      colorClass: "text-rose-600 dark:text-rose-400",
      icon: FileVideo,
    }),
    pdf: Object.freeze({
      kind: "pdf",
      extensions: Object.freeze(["pdf"]),
      fileNames: Object.freeze([]),
      colorClass: "text-red-600 dark:text-red-400",
      icon: FilePdf,
    }),
    csv: Object.freeze({
      kind: "csv",
      extensions: Object.freeze(["csv", "tsv"]),
      fileNames: Object.freeze([]),
      colorClass: "text-emerald-600 dark:text-emerald-400",
      icon: FileCsv,
    }),
    spreadsheet: Object.freeze({
      kind: "spreadsheet",
      extensions: Object.freeze(["xls", "xlsx", "ods"]),
      fileNames: Object.freeze([]),
      colorClass: "text-green-600 dark:text-green-400",
      icon: FileXls,
    }),
    presentation: Object.freeze({
      kind: "presentation",
      extensions: Object.freeze(["ppt", "pptx", "key", "odp"]),
      fileNames: Object.freeze([]),
      colorClass: "text-orange-600 dark:text-orange-400",
      icon: FilePpt,
    }),
    archive: Object.freeze({
      kind: "archive",
      extensions: Object.freeze(["zip", "tar", "gz", "tgz", "bz2", "xz", "7z", "rar"]),
      fileNames: Object.freeze([]),
      colorClass: "text-amber-700 dark:text-amber-400",
      icon: FileArchive,
    }),
    text: Object.freeze({
      kind: "text",
      extensions: Object.freeze(["txt", "log"]),
      fileNames: Object.freeze([]),
      colorClass: "text-slate-500 dark:text-slate-400",
      icon: FileTxt,
    }),
    code: Object.freeze({
      kind: "code",
      extensions: Object.freeze([
        "dart",
        "lua",
        "zig",
        "nim",
        "ex",
        "exs",
        "erl",
        "hs",
        "ml",
        "scala",
        "clj",
        "r",
        "m",
        "mm",
        "sol",
        "proto",
        "wasm",
        "wat",
        "tf",
        "hcl",
        "nix",
        "astro",
      ]),
      fileNames: Object.freeze([]),
      colorClass: "text-teal-600 dark:text-teal-400",
      icon: FileCode,
    }),
  });

const FILE_NAME_TO_SEMANTIC_KIND: ReadonlyMap<string, FileSemanticKind> = (() => {
  const map = new Map<string, FileSemanticKind>();
  for (const kind of FILE_SEMANTIC_KINDS) {
    const meta = FILE_SEMANTIC_TABLE[kind];
    for (const fileName of meta.fileNames) {
      map.set(fileName, kind);
    }
  }
  return map;
})();

const EXTENSION_TO_SEMANTIC_KIND: ReadonlyMap<string, FileSemanticKind> = (() => {
  const map = new Map<string, FileSemanticKind>();
  for (const kind of FILE_SEMANTIC_KINDS) {
    const meta = FILE_SEMANTIC_TABLE[kind];
    for (const ext of meta.extensions) {
      map.set(ext, kind);
    }
  }
  return map;
})();

const ROUTE_NAME_TOKENS = new Set(["route", "routes", "router", "routing"]);

function extractBaseName(nameOrPath: string): string {
  const normalized = nameOrPath.trim().replaceAll("\\", "/");
  if (!normalized) {
    return "";
  }
  const parts = normalized.split("/");
  return (parts[parts.length - 1] ?? "").toLowerCase();
}

function extractExtension(baseName: string, explicitExtension?: string | null): string | null {
  const trimmedExt = explicitExtension?.trim().replace(/^\./, "").toLowerCase();
  if (trimmedExt) {
    return trimmedExt;
  }
  const dotIndex = baseName.lastIndexOf(".");
  if (dotIndex <= 0 || dotIndex === baseName.length - 1) {
    return null;
  }
  return baseName.slice(dotIndex + 1);
}

function isRouteFileName(baseName: string): boolean {
  const dotIndex = baseName.lastIndexOf(".");
  const stem = dotIndex > 0 ? baseName.slice(0, dotIndex) : baseName;
  if (!stem) {
    return false;
  }
  const tokens = stem.split(/[-_.\s]+/).filter(Boolean);
  return tokens.some((token) => ROUTE_NAME_TOKENS.has(token));
}

export function resolveFileSemanticKind(
  fileName: string,
  extension?: string | null,
): FileSemanticKind {
  const baseName = extractBaseName(fileName);

  if (baseName) {
    const exactFile = FILE_NAME_TO_SEMANTIC_KIND.get(baseName);
    if (exactFile) {
      return exactFile;
    }

    if (baseName.startsWith(".env.") || baseName.endsWith(".env")) {
      return "env";
    }

    if (baseName.startsWith("dockerfile.") || baseName.endsWith(".dockerfile")) {
      return "docker";
    }

    if (isRouteFileName(baseName)) {
      return "route";
    }
  }

  const resolvedExt = extractExtension(baseName, extension);
  if (resolvedExt) {
    const extMatch = EXTENSION_TO_SEMANTIC_KIND.get(resolvedExt);
    if (extMatch) {
      return extMatch;
    }
  }

  return "default";
}

export interface SemanticFileIconProps {
  name: string;
  extension?: string | null;
  size?: number;
  className?: string;
}

export function SemanticFileIcon({
  name,
  extension = null,
  size = 14,
  className = "",
}: SemanticFileIconProps) {
  const semanticKind = resolveFileSemanticKind(name, extension);
  const meta = FILE_SEMANTIC_TABLE[semanticKind];
  const IconComponent = meta.icon;

  return (
    <IconComponent
      aria-hidden={true}
      data-file-semantic={semanticKind}
      size={size}
      weight="duotone"
      className={`block shrink-0 ${meta.colorClass} ${className}`.trim()}
    />
  );
}
