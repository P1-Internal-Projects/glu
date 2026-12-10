"use client";

import Link from "next/link";
import { useState } from "react";
import { CATALOG, CATEGORY_LABELS } from "./catalog";
import { Thumbnail } from "./preview";

export function Gallery() {
  const [category, setCategory] = useState<string | null>(null);
  const blocks = CATALOG.blocks.filter((b) => !category || b.category === category);
  return (
    <section className="lib-gallery">
      <aside className="lib-side">
        <h2>Categories</h2>
        <button className="lib-chip" aria-pressed={category === null} onClick={() => setCategory(null)}>
          All blocks <span>{CATALOG.blocks.length}</span>
        </button>
        {CATALOG.categories.map((c) => (
          <button key={c} className="lib-chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
            {CATEGORY_LABELS[c]} <span>{CATALOG.blocks.filter((b) => b.category === c).length}</span>
          </button>
        ))}
      </aside>
      <div>
        <div className="lib-grid">
          {blocks.map((b) => (
            <div key={b.name} className="lib-card">
              <Thumbnail name={b.name} />
              <div className="lib-card-body">
                <div className="lib-card-head">
                  <h3>
                    <Link href={`/library/${b.name}`} className="lib-card-link">
                      {b.title}
                    </Link>
                  </h3>
                  <span className="lib-tag">{CATEGORY_LABELS[b.category]}</span>
                </div>
                <p>{b.description}</p>
                <code>@glu/{b.name}</code>
              </div>
            </div>
          ))}
        </div>
        {!category && (
          <div className="lib-siteonly">
            <h2>Kept on the university site</h2>
            <p>
              These blocks are wired to the university&rsquo;s own data and routes, so they are not
              published for other sites.
            </p>
            <ul>
              {CATALOG.siteOnly.map((s) => (
                <li key={s.name}>
                  <strong>{s.title}</strong> &mdash; {s.reason}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
