#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

fs.rmSync(DIST, { recursive: true, force: true });

console.log("Building @wzrost/ui with tsc...");
execSync("npx tsc -p tsconfig.lib.json", { stdio: "inherit" });

// Rewrite `@/...` path aliases in emitted .js and .d.ts files to relative imports
function rewriteDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      rewriteDir(full);
      continue;
    }
    if (!entry.name.endsWith(".js") && !entry.name.endsWith(".d.ts")) continue;

    let content = fs.readFileSync(full, "utf8");
    const isJs = entry.name.endsWith(".js");

    // Rewrite `@/foo/bar` -> relative path
    content = content.replace(
      /(from\s+["'])@\/([^"']+)(["'])/g,
      (_, pre, target, post) => {
        const absTarget = path.join(DIST, target);
        let rel = path.relative(path.dirname(full), absTarget).replace(/\\/g, "/");
        if (!rel.startsWith(".")) rel = "./" + rel;
        if (isJs && !rel.endsWith(".js")) rel += ".js";
        return `${pre}${rel}${post}`;
      }
    );

    // Ensure relative JS exports/imports in index.js & components have .js extension for native Node ESM
    if (isJs) {
      content = content.replace(
        /(from\s+["'])(\.\.?\/[^"']+)(["'])/g,
        (match, pre, rel, post) => {
          if (rel.endsWith(".js") || rel.endsWith(".json") || rel.endsWith(".css")) {
            return match;
          }
          return `${pre}${rel}.js${post}`;
        }
      );
    }

    fs.writeFileSync(full, content);
  }
}

rewriteDir(DIST);
console.log("✓ Built @wzrost/ui into dist/");
