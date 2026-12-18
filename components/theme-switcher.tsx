"use client";

import { useEffect, useState } from "react";

/**
 * ThemeSwitcher: a demo control that reskins the entire site by setting the
 * `data-theme` attribute on <html>. Each theme is a block of --glu-* token
 * overrides in design-system/themes.css; because every component resolves
 * colour, type, radius and shadow through those tokens, switching themes
 * touches zero component code.
 *
 * Themes: "" = Grand Lakes as shipped (default), "lakeshore" = full rebrand,
 * "evergreen" = palette and shape swap, "contrast" = high-contrast / accessible.
 *
 * The choice persists in localStorage, and `?theme=<id>` in the URL selects one
 * directly, so a demo link can open on a given theme. THEME_INIT_SCRIPT applies
 * the saved choice before first paint; this component then keeps it in sync.
 */
export const THEMES: { id: string; label: string }[] = [
  { id: "", label: "Grand Lakes" },
  { id: "lakeshore", label: "Lakeshore" },
  { id: "evergreen", label: "Evergreen" },
  { id: "contrast", label: "High Contrast" },
];

export const THEME_STORAGE_KEY = "glu-demo-theme";

/**
 * Inlined at the top of <body> by the site layout, so it runs while the page
 * parses and a saved theme never flashes the default one first.
 */
export const THEME_INIT_SCRIPT = `(function(){try{
var ids=${JSON.stringify(THEMES.map((t) => t.id).filter(Boolean))};
var q=new URLSearchParams(location.search).get("theme");
if(q!==null){q=ids.indexOf(q)>=0?q:"";if(q)localStorage.setItem("${THEME_STORAGE_KEY}",q);else localStorage.removeItem("${THEME_STORAGE_KEY}");}
var t=q!==null?q:localStorage.getItem("${THEME_STORAGE_KEY}");
if(t&&ids.indexOf(t)>=0)document.documentElement.setAttribute("data-theme",t);
}catch(e){}})();`;

function apply(id: string) {
  const root = document.documentElement;
  if (id) root.setAttribute("data-theme", id);
  else root.removeAttribute("data-theme");
}

export function ThemeSwitcher() {
  // null until mounted: the server cannot know the saved theme, so nothing is
  // marked pressed until the client reads what the init script applied.
  const [active, setActive] = useState<string | null>(null);

  // Pick up whatever the init script applied.
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") ?? "";
    setActive(THEMES.some((t) => t.id === current) ? current : "");
  }, []);

  function choose(id: string) {
    apply(id);
    setActive(id);
    try {
      if (id) localStorage.setItem(THEME_STORAGE_KEY, id);
      else localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      /* storage unavailable: the theme still applies for this page */
    }
  }

  return (
    <div
      role="group"
      aria-label="Demo theme switcher"
      style={{
        position: "fixed",
        bottom: 16,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: 5,
        maxWidth: "calc(100vw - 32px)",
        overflowX: "auto",
        borderRadius: 999,
        background: "rgba(17,17,17,0.92)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.28)",
        fontFamily: "system-ui, sans-serif",
        backdropFilter: "blur(4px)",
      }}
    >
      <span
        style={{
          color: "rgba(255,255,255,0.6)",
          fontSize: 11,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          padding: "0 8px 0 6px",
        }}
      >
        Theme
      </span>
      {THEMES.map((t) => {
        const on = active === t.id;
        return (
          <button
            key={t.id || "default"}
            type="button"
            onClick={() => choose(t.id)}
            aria-pressed={on}
            style={{
              cursor: "pointer",
              border: "none",
              borderRadius: 999,
              padding: "7px 14px",
              whiteSpace: "nowrap",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "inherit",
              color: on ? "#111" : "#fff",
              background: on ? "#fdb515" : "rgba(255,255,255,0.12)",
              transition: "background 150ms ease, color 150ms ease",
            }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
