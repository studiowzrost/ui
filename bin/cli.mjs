#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, "..");
const UI_ROOT = path.join(PKG_ROOT, "src/components/ui");

function collectComponents(dir, map = new Map()) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectComponents(full, map);
    } else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) {
      const slug = entry.name.replace(/\.(tsx|ts)$/, "");
      const relFromUi = path.relative(UI_ROOT, full).replace(/\\/g, "/");
      map.set(slug, { slug, full, relFromUi });
    }
  }
  return map;
}

function copyFileEnsureDir(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function resolveInternalDeps(filePath, visited = new Set()) {
  if (visited.has(filePath) || !fs.existsSync(filePath)) return visited;
  visited.add(filePath);

  const code = fs.readFileSync(filePath, "utf8");
  const matches = code.matchAll(/from\s+["']@\/(components\/ui\/[^"']+|lib\/[^"']+)["']/g);
  for (const m of matches) {
    const base = path.join(PKG_ROOT, "src", m[1]);
    for (const ext of [".tsx", ".ts"]) {
      if (fs.existsSync(base + ext)) {
        resolveInternalDeps(base + ext, visited);
        break;
      }
    }
  }
  return visited;
}

const [, , cmd, ...args] = process.argv;
const components = collectComponents(UI_ROOT);

if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") {
  console.log(`
@wzrost/ui CLI — Zero-dependency UI/UX Components (Wzrost Studio)

Użycie:
  wzrost-ui list                  Wyświetla wszystkie dostępne komponenty
  wzrost-ui init                  Kopiuje src/lib/cn.ts oraz src/styles/wzrost-ui.css
  wzrost-ui add <nazwa...>        Kopiuje komponent(y) wraz z zależnościami wewnętrznymi

Przykłady:
  npx wzrost-ui init
  npx wzrost-ui add kanban-board notification-center copy-button
`);
  process.exit(0);
}

if (cmd === "list") {
  const grouped = new Map();
  for (const item of components.values()) {
    const folder = path.dirname(item.relFromUi);
    if (!grouped.has(folder)) grouped.set(folder, []);
    grouped.get(folder).push(item.slug);
  }
  for (const [folder, slugs] of [...grouped.entries()].sort()) {
    console.log(`\n[${folder}]`);
    console.log("  " + slugs.sort().join(", "));
  }
  console.log(`\nŁącznie: ${components.size} komponentów.`);
  process.exit(0);
}

const cwd = process.cwd();

if (cmd === "init") {
  copyFileEnsureDir(
    path.join(PKG_ROOT, "src/lib/cn.ts"),
    path.join(cwd, "src/lib/cn.ts")
  );
  copyFileEnsureDir(
    path.join(PKG_ROOT, "src/styles/wzrost-ui.css"),
    path.join(cwd, "src/styles/wzrost-ui.css")
  );
  console.log("✓ Skopiowano src/lib/cn.ts");
  console.log("✓ Skopiowano src/styles/wzrost-ui.css");
  console.log('\nDodaj do swojego globals.css:\n  @import "../styles/wzrost-ui.css";');
  process.exit(0);
}

if (cmd === "add") {
  if (args.length === 0) {
    console.error("Podaj nazwę komponentu, np.: wzrost-ui add kanban-board");
    process.exit(1);
  }

  const filesToCopy = new Set();
  for (const name of args) {
    const found = components.get(name);
    if (!found) {
      console.error(`Nie znaleziono komponentu "${name}". Użyj "wzrost-ui list".`);
      process.exit(1);
    }
    resolveInternalDeps(found.full, filesToCopy);
  }

  for (const srcFile of filesToCopy) {
    const rel = path.relative(path.join(PKG_ROOT, "src"), srcFile);
    const dest = path.join(cwd, "src", rel);
    copyFileEnsureDir(srcFile, dest);
    console.log(`✓ Dodano src/${rel.replace(/\\/g, "/")}`);
  }
  process.exit(0);
}

console.error(`Nieznana komenda: "${cmd}". Użyj "wzrost-ui help".`);
process.exit(1);
