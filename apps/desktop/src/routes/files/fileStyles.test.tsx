import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import {
  FILE_SEMANTIC_KINDS,
  FILE_SEMANTIC_TABLE,
  isFileSemanticKind,
  resolveFileSemanticKind,
  SemanticFileIcon,
} from "./fileStyles";

describe("fileStyles semantic resolution & rendering", () => {
  it("maintains SSOT for FILE_SEMANTIC_KINDS, isFileSemanticKind, and non-empty metadata", () => {
    for (const kind of FILE_SEMANTIC_KINDS) {
      expect(isFileSemanticKind(kind)).toBe(true);
      const meta = FILE_SEMANTIC_TABLE[kind];
      expect(meta.kind).toBe(kind);
      expect(meta.colorClass.trim().length).toBeGreaterThan(0);
      expect(meta.icon).toBeDefined();
      if (kind !== "default") {
        expect(meta.extensions.length + meta.fileNames.length).toBeGreaterThan(0);
      }
    }

    // Boundary & invalid values
    expect(isFileSemanticKind("")).toBe(false);
    expect(isFileSemanticKind("HTML")).toBe(false);
    expect(isFileSemanticKind("unknown")).toBe(false);
    expect(isFileSemanticKind(null)).toBe(false);
    expect(isFileSemanticKind(undefined)).toBe(false);
    expect(isFileSemanticKind(123)).toBe(false);
  });

  it("resolves common languages, web, docs, route, config, and media file types", () => {
    // Web & frontend
    expect(resolveFileSemanticKind("index.html")).toBe("html");
    expect(resolveFileSemanticKind("styles.css")).toBe("css");
    expect(resolveFileSemanticKind("theme.scss")).toBe("css");
    expect(resolveFileSemanticKind("App.vue")).toBe("vue");
    expect(resolveFileSemanticKind("Counter.svelte")).toBe("svelte");

    // Docs & Markdown
    expect(resolveFileSemanticKind("README.md")).toBe("markdown");
    expect(resolveFileSemanticKind("guide.mdx")).toBe("markdown");
    expect(resolveFileSemanticKind("spec.docx")).toBe("docs");
    expect(resolveFileSemanticKind("architecture.rst")).toBe("docs");
    expect(resolveFileSemanticKind("LICENSE")).toBe("docs");
    expect(resolveFileSemanticKind("docs")).toBe("docs");

    // Route files
    expect(resolveFileSemanticKind("route.ts")).toBe("route");
    expect(resolveFileSemanticKind("routes.tsx")).toBe("route");
    expect(resolveFileSemanticKind("router.js")).toBe("route");
    expect(resolveFileSemanticKind("user.route.ts")).toBe("route");
    expect(resolveFileSemanticKind("api-router.go")).toBe("route");
    expect(resolveFileSemanticKind("src/routes/app.routes.ts")).toBe("route");

    // Programming languages
    expect(resolveFileSemanticKind("index.js")).toBe("js");
    expect(resolveFileSemanticKind("App.jsx")).toBe("jsx");
    expect(resolveFileSemanticKind("main.ts")).toBe("ts");
    expect(resolveFileSemanticKind("FilesView.tsx")).toBe("tsx");
    expect(resolveFileSemanticKind("main.go")).toBe("go");
    expect(resolveFileSemanticKind("go.mod")).toBe("go");
    expect(resolveFileSemanticKind("go.sum")).toBe("go");
    expect(resolveFileSemanticKind("script.py")).toBe("python");
    expect(resolveFileSemanticKind("notebook.ipynb")).toBe("python");
    expect(resolveFileSemanticKind("lib.rs")).toBe("rust");
    expect(resolveFileSemanticKind("kernel.c")).toBe("c");
    expect(resolveFileSemanticKind("engine.cpp")).toBe("cpp");
    expect(resolveFileSemanticKind("Program.cs")).toBe("csharp");
    expect(resolveFileSemanticKind("Main.java")).toBe("java");
    expect(resolveFileSemanticKind("App.kt")).toBe("kotlin");
    expect(resolveFileSemanticKind("ViewController.swift")).toBe("swift");
    expect(resolveFileSemanticKind("server.rb")).toBe("ruby");
    expect(resolveFileSemanticKind("Gemfile")).toBe("ruby");
    expect(resolveFileSemanticKind("index.php")).toBe("php");
    expect(resolveFileSemanticKind("schema.sql")).toBe("sql");
    expect(resolveFileSemanticKind("schema.graphql")).toBe("graphql");
    expect(resolveFileSemanticKind("build.zig")).toBe("code");

    // Config, DevOps, Git, Env, Lock
    expect(resolveFileSemanticKind("package.json")).toBe("json");
    expect(resolveFileSemanticKind("ci.yml")).toBe("yaml");
    expect(resolveFileSemanticKind("Cargo.toml")).toBe("toml");
    expect(resolveFileSemanticKind("Info.plist")).toBe("xml");
    expect(resolveFileSemanticKind("deploy.sh")).toBe("shell");
    expect(resolveFileSemanticKind("Makefile")).toBe("shell");
    expect(resolveFileSemanticKind("Dockerfile")).toBe("docker");
    expect(resolveFileSemanticKind("Dockerfile.prod")).toBe("docker");
    expect(resolveFileSemanticKind("docker-compose.yml")).toBe("docker");
    expect(resolveFileSemanticKind(".gitignore")).toBe("git");
    expect(resolveFileSemanticKind(".env.local")).toBe("env");
    expect(resolveFileSemanticKind(".env.staging")).toBe("env");
    expect(resolveFileSemanticKind("package-lock.json")).toBe("lock");
    expect(resolveFileSemanticKind("Cargo.lock")).toBe("lock");
    expect(resolveFileSemanticKind(".editorconfig")).toBe("config");

    // Media & Assets
    expect(resolveFileSemanticKind("logo.svg")).toBe("svg");
    expect(resolveFileSemanticKind("hero.png")).toBe("image");
    expect(resolveFileSemanticKind("sound.mp3")).toBe("audio");
    expect(resolveFileSemanticKind("demo.mp4")).toBe("video");
    expect(resolveFileSemanticKind("manual.pdf")).toBe("pdf");
    expect(resolveFileSemanticKind("metrics.csv")).toBe("csv");
    expect(resolveFileSemanticKind("budget.xlsx")).toBe("spreadsheet");
    expect(resolveFileSemanticKind("deck.pptx")).toBe("presentation");
    expect(resolveFileSemanticKind("release.tar.gz")).toBe("archive");
    expect(resolveFileSemanticKind("notes.txt")).toBe("text");

    // Case-insensitivity, paths, explicit extension, and fallback boundaries
    expect(resolveFileSemanticKind("INDEX.HTML")).toBe("html");
    expect(resolveFileSemanticKind("src\\server\\MAIN.GO")).toBe("go");
    expect(resolveFileSemanticKind("untitled", "py")).toBe("python");
    expect(resolveFileSemanticKind("untitled", ".ts")).toBe("ts");
    expect(resolveFileSemanticKind("")).toBe("default");
    expect(resolveFileSemanticKind("   ")).toBe("default");
    expect(resolveFileSemanticKind("MakefileWithoutMatch.unknownext")).toBe("default");
  });

  it("renders SemanticFileIcon with dedicated SVG glyphs and semantic attributes", () => {
    const samples: ReadonlyArray<{ name: string; expectedKind: string; expectedColor: string }> = [
      { name: "index.html", expectedKind: "html", expectedColor: "text-rose-600" },
      { name: "styles.css", expectedKind: "css", expectedColor: "text-pink-600" },
      { name: "README.md", expectedKind: "markdown", expectedColor: "text-indigo-500" },
      { name: "guide.docx", expectedKind: "docs", expectedColor: "text-purple-600" },
      { name: "route.ts", expectedKind: "route", expectedColor: "text-indigo-600" },
      { name: "index.js", expectedKind: "js", expectedColor: "text-amber-600" },
      { name: "main.ts", expectedKind: "ts", expectedColor: "text-sky-600" },
      { name: "server.go", expectedKind: "go", expectedColor: "text-cyan-600" },
      { name: "train.py", expectedKind: "python", expectedColor: "text-emerald-600" },
      { name: "unknown.xyz", expectedKind: "default", expectedColor: "text-muted" },
    ];

    for (const sample of samples) {
      const html = renderToStaticMarkup(<SemanticFileIcon name={sample.name} size={14} />);
      expect(html).toContain("<svg");
      expect(html).toContain(`data-file-semantic="${sample.expectedKind}"`);
      expect(html).toContain(sample.expectedColor);
    }
  });
});
