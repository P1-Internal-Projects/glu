import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyCommand } from "../copy-command";
import { FullPreview } from "../preview";
import { CATALOG, CATEGORY_LABELS } from "../catalog";

export function generateStaticParams() {
  return CATALOG.blocks.map((b) => ({ name: b.name }));
}

type RegistryItem = {
  docs?: string;
  dependencies: string[];
  registryDependencies: string[];
  files: { path: string }[];
};

/** The published registry entry, so the page shows exactly what an install writes. */
function readItem(name: string): RegistryItem | null {
  const file = path.join(process.cwd(), "public/r", `${name}.json`);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
}

/** Every file an install writes: the block's own and its registry dependencies', depth first. */
function installedFiles(name: string, seen = new Set<string>()): string[] {
  if (seen.has(name)) return [];
  seen.add(name);
  const item = readItem(name);
  if (!item) return [];
  return [
    ...item.files.map((f) => f.path),
    ...item.registryDependencies.flatMap((d) => installedFiles(d.replace(/^@glu\//, ""), seen)),
  ];
}

export default async function BlockPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const block = CATALOG.blocks.find((b) => b.name === name);
  if (!block) notFound();
  const item = readItem(name);
  const files = installedFiles(name);
  const register = item?.docs?.split("\n").filter((l) => l.startsWith("  ")).map((l) => l.trim()).join("\n");

  return (
    <main className="lib-detail">
      <div className="lib-crumbs">
        <Link href="/library">Blocks</Link> / {CATEGORY_LABELS[block.category]} / {block.title}
      </div>
      <div className="lib-detail-head">
        <div>
          <h1>{block.title}</h1>
          <p className="lib-lede">{block.description}</p>
        </div>
        <span className="lib-tag">{CATEGORY_LABELS[block.category]}</span>
      </div>

      <FullPreview name={name} />

      <div className="lib-detail-grid">
        <div>
          <h2>Install</h2>
          <CopyCommand command={`pnpm dlx shadcn@latest add @glu/${name}`} />
          {register && (
            <>
              <h2>Register in puck.config.tsx</h2>
              <CopyCommand command={register} />
            </>
          )}
        </div>
        <div>
          <h2>Files written</h2>
          <ul className="lib-files">
            {files.map((f) => (
              <li key={f}>
                <code>{f}</code>
              </li>
            ))}
          </ul>
          {item && item.dependencies.length > 0 && (
            <>
              <h2>Packages</h2>
              <ul className="lib-files">
                {item.dependencies.map((d) => (
                  <li key={d}>
                    <code>{d}</code>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="lib-note">
            Source: <code>{block.file}</code> &mdash; the same file the university site renders.
          </p>
        </div>
      </div>
    </main>
  );
}
