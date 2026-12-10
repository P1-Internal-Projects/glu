import { CopyCommand } from "./copy-command";
import { Gallery } from "./gallery";
import { CATALOG, IMAGES_SNIPPET, REGISTRY_SNIPPET } from "./catalog";

export default function LibraryPage() {
  return (
    <main>
      <section className="lib-hero">
        <p className="lib-eyebrow">Grand Lakes University &middot; Web Services</p>
        <h1>GLU Blocks</h1>
        <p className="lib-lede">
          The {CATALOG.blocks.length} Puck blocks that build the university site, published for every
          school and department site on P1. Install a block and you own its code, already in GLU&rsquo;s
          colours, type and editor guidance.
        </p>
        <div className="lib-install">
          <div>
            <h2>1. Add the registry to components.json</h2>
            <CopyCommand command={REGISTRY_SNIPPET} />
          </div>
          <div>
            <h2>2. Install</h2>
            <CopyCommand label="One" command="pnpm dlx shadcn@latest add @glu/<name>" />
            <CopyCommand label="All" command="pnpm dlx shadcn@latest add @glu/base" />
          </div>
          <div>
            <h2>3. Once per site: GLU styles</h2>
            <CopyCommand label="styles.css" command={'@import "../design-system/globals.css";'} />
          </div>
          <div>
            <h2>4. Once per site: GLU imagery</h2>
            <CopyCommand label="next.config" command={IMAGES_SNIPPET} />
          </div>
        </div>
      </section>
      <Gallery />
    </main>
  );
}
