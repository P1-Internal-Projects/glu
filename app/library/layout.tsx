import "../styles.css";
import "./library.css";
import type { Metadata } from "next";
import Link from "next/link";
import { HtmlShell } from "../../components/html-shell";
import { GLULogo } from "../../design-system/components/glu-logo";

export const metadata: Metadata = {
  title: "GLU Component Library",
  description: "Grand Lakes University's Puck blocks, published for every school and department site.",
};

/**
 * Its own root layout, beside the site's and the editor's: the library is a
 * static catalog and never reads a P1 document.
 */
export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return (
    <HtmlShell lang="en-US">
      <div className="lib">
        <header className="lib-bar">
          <Link href="/library" className="lib-brand">
            <GLULogo color="#ffffff" width={150} />
            <span className="lib-brand-sep" />
            <span className="lib-brand-name">Component Library</span>
          </Link>
          <nav className="lib-nav">
            <Link href="/library">Blocks</Link>
            <a href="/r/registry.json">registry.json</a>
            <a href="/storybook/index.html">Storybook</a>
          </nav>
        </header>
        {children}
        <footer className="lib-foot">
          Published from the Grand Lakes University site repository. The blocks are the same files the
          university site runs.
        </footer>
      </div>
    </HtmlShell>
  );
}
