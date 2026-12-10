#!/usr/bin/env node
/**
 * Publishes GLU's own Puck blocks as a shadcn registry.
 *
 * GLU keeps using its components straight from this repo. This script packages
 * the same files, unchanged, so another site (a school or department site) can
 * install one with `pnpm dlx shadcn@latest add @glu/<name>`.
 *
 * Every file keeps its path from this repo as its install target, so the
 * blocks' relative imports (`../../design-system/tokens`) resolve the same way
 * in the installing site with no rewriting.
 *
 * Usage: node scripts/build-glu-registry.mjs [--out public/r] [--base-url URL]
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const outDir = path.resolve(root, flag("--out", "public/r"));

const catalog = JSON.parse(fs.readFileSync(path.join(root, "library/catalog.json"), "utf8"));
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const versions = { ...pkg.dependencies, ...pkg.devDependencies };

/** Packages every Next starter-kit site already has; listing them would make shadcn reinstall them. */
const PROVIDED = new Set(["react", "react-dom", "next"]);

const blockByFile = new Map(catalog.blocks.map((b) => [b.file, b]));

/** Which registry item a shared file belongs to. */
function itemNameFor(rel) {
  const block = blockByFile.get(rel);
  if (block) return block.name;
  const base = path.basename(rel).replace(/\.(tsx?|mjs|js|css)$/, "");
  if (rel === "design-system/tokens.ts") return "tokens";
  if (rel.startsWith("design-system/components/")) return `ui-${base}`;
  return `internal-${base}`;
}

const EXTS = ["", ".ts", ".tsx", ".js", ".mjs", "/index.ts", "/index.tsx"];
function resolveLocal(fromRel, spec) {
  const abs = path.resolve(root, path.dirname(fromRel), spec);
  for (const ext of EXTS) {
    const p = abs + ext;
    if (fs.existsSync(p) && fs.statSync(p).isFile()) return path.relative(root, p);
  }
  throw new Error(`${fromRel}: cannot resolve ${spec}`);
}

function packageName(spec) {
  const parts = spec.split("/");
  return spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

const IMPORT_RE = /(?:from\s+|import\s*\(\s*|import\s+)["']([^"']+)["']/g;
function scan(rel) {
  const src = fs.readFileSync(path.join(root, rel), "utf8");
  const local = new Set();
  const npm = new Set();
  for (const [, spec] of src.matchAll(IMPORT_RE)) {
    if (spec.startsWith(".")) local.add(resolveLocal(rel, spec));
    else if (spec.startsWith("@/")) throw new Error(`${rel}: alias import ${spec} is not supported`);
    else if (!PROVIDED.has(packageName(spec))) npm.add(packageName(spec));
  }
  return { src, local: [...local], npm: [...npm] };
}

/** One registry item per file, keyed by item name. */
const items = new Map();
function addFile(rel) {
  const name = itemNameFor(rel);
  if (items.has(name)) return name;
  const { src, local, npm } = scan(rel);
  const item = {
    name,
    rel,
    content: src,
    deps: npm.map((n) => (versions[n] ? `${n}@${versions[n]}` : n)),
    registryDeps: [],
  };
  items.set(name, item);
  for (const dep of local) {
    const depName = addFile(dep);
    if (depName !== name) item.registryDeps.push(depName);
  }
  return name;
}

for (const block of catalog.blocks) addFile(block.file);

// Files no block imports but some need: the `ai` field metadata the blocks and
// ai-hints set is declared on Puck's types by this ambient module, so it ships
// with the hints. Without it a fresh site fails typecheck on BaseField.ai.
const AMBIENT = { "internal-ai-hints": ["types/puck-ai.d.ts"] };

// The token stylesheet travels with the tokens: blocks read the TS values, and
// the CSS custom properties and font stacks give the rest of the page the same look.
const tokens = items.get("tokens");
const tokenCss = {
  path: "design-system/globals.css",
  content: fs.readFileSync(path.join(root, "design-system/globals.css"), "utf8"),
};

const ns = catalog.namespace;
const fileType = (rel) => (rel.endsWith(".css") ? "registry:file" : rel.startsWith("components/puck/glu-") ? "registry:component" : "registry:lib");

function toRegistryItem(item) {
  const block = catalog.blocks.find((b) => b.name === item.name);
  const files = [{ path: item.rel, content: item.content, type: fileType(item.rel), target: item.rel }];
  if (item.name === "tokens") files.push({ ...tokenCss, type: "registry:file", target: tokenCss.path });
  for (const rel of AMBIENT[item.name] ?? []) {
    files.push({ path: rel, content: fs.readFileSync(path.join(root, rel), "utf8"), type: "registry:file", target: rel });
  }
  const out = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: block ? "registry:block" : "registry:lib",
    title: block ? `GLU ${block.title}` : item.name,
    description: block ? block.description : `Shared by the GLU blocks: ${item.rel}`,
    dependencies: item.deps,
    registryDependencies: item.registryDeps.map((d) => `${ns}/${d}`),
    files,
  };
  if (block) {
    out.categories = [block.category];
    out.meta = { puckKey: block.puckKey, exportName: block.configExport, source: item.rel };
    const importPath = `./${item.rel.replace(/\.tsx?$/, "")}`;
    out.docs = [
      `Register it in puck.config.tsx:`,
      ``,
      `  import { ${block.configExport} } from "${importPath}";`,
      `  components: { ..., ${block.puckKey}: ${block.configExport} }`,
      ``,
      `Once per site: import design-system/globals.css from your root stylesheet, and allow`,
      `media.p1.pantheon.io and images.unsplash.com in next.config images.remotePatterns.`,
    ].join("\n");
  }
  return out;
}

const base = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "base",
  type: "registry:block",
  title: "GLU blocks",
  description: "Every shared Grand Lakes University block, with GLU's tokens and design-system primitives.",
  dependencies: [],
  registryDependencies: [`${ns}/tokens`, ...catalog.blocks.map((b) => `${ns}/${b.name}`)],
  files: [],
};

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const all = [base, ...[...items.values()].map(toRegistryItem)];
for (const item of all) {
  fs.writeFileSync(path.join(outDir, `${item.name}.json`), JSON.stringify(item, null, 2) + "\n");
}

const index = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "glu",
  homepage: "/library",
  items: all.map(({ files, ...rest }) => ({
    ...rest,
    files: files.map(({ content, ...f }) => f),
  })),
};
fs.writeFileSync(path.join(outDir, "registry.json"), JSON.stringify(index, null, 2) + "\n");

if (!tokens) throw new Error("no block imports design-system/tokens.ts; the tokens item is missing");
console.log(`Wrote ${all.length} items to ${path.relative(root, outDir)}/`);
for (const item of all) {
  console.log(`  ${item.name.padEnd(28)} ${item.files.length} file(s)  deps: ${item.registryDependencies.map((d) => d.replace(`${ns}/`, "")).join(", ") || "-"}`);
}
