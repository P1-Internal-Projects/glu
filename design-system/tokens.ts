/**
 * GLU's brand palette as shipped: the literal values behind the default theme.
 * Components never read these. They read `colors` below, whose entries are CSS
 * variables, so a theme (a `[data-theme]` block in design-system/themes.css)
 * can repoint every colour on the site without touching a component. Use
 * `palette` only where a real hex value is required, e.g. contrast maths in
 * the Storybook foundations. design-system/globals.css declares the same values
 * at :root, and a test keeps the two in step.
 */
export const palette = {
  crimson: "#8B0015",    // Deep collegiate crimson (nav, footer, dark sections)
  crimsonDark: "#6B0010",
  crimsonLight: "#B22030",
  accentRed: "#C0392B",  // Alizarin / medium red (accents, links)
  gold: "#C8922A",       // Collegiate gold (CTAs, highlights)
  goldDark: "#A87522",
  goldLight: "#E8B04A",
  white: "#ffffff",
  offWhite: "#FFF5F5",   // Warm blush off-white
  rose: "#FDECEA",       // Very light red tint (subtle section bg)
  dark: "#1A0505",       // Near-black with red tint (body text)
  muted: "#6B4040",      // Warm muted (secondary text)
  border: "#EDD5D5",
  error: "#c0392b",
  success: "#1a7a4a",
} as const;

/** The palette as CSS variables: what components read, and what themes override. */
export const colors = {
  crimson: "var(--glu-crimson)",
  crimsonDark: "var(--glu-crimson-dark)",
  crimsonLight: "var(--glu-crimson-light)",
  accentRed: "var(--glu-accent-red)",
  gold: "var(--glu-gold)",
  goldDark: "var(--glu-gold-dark)",
  goldLight: "var(--glu-gold-light)",
  white: "var(--glu-white)",
  offWhite: "var(--glu-off-white)",
  rose: "var(--glu-rose)",
  dark: "var(--glu-dark)",
  muted: "var(--glu-muted)",
  border: "var(--glu-border)",
  error: "var(--glu-error)",
  success: "var(--glu-success)",
} as const satisfies Record<keyof typeof palette, string>;

/**
 * A token colour at a given opacity, for overlays and tints. It goes through
 * color-mix so the tint follows the active theme; an rgba() literal would pin
 * the default palette.
 */
export function tint(color: string, alpha: number): string {
  return `color-mix(in srgb, ${color} ${Math.round(alpha * 1000) / 10}%, transparent)`;
}

export const typography = {
  // The faces are loaded by next/font in components/html-shell.tsx, which sets
  // these variables on <html>; a theme may repoint them.
  fontHeading: "var(--font-heading)",
  fontBody: "var(--font-body)",
  fontMono: "'Fira Code', 'Courier New', monospace",
  sizeXs: "0.75rem",
  sizeSm: "0.875rem",
  sizeBase: "1rem",
  sizeLg: "1.125rem",
  sizeXl: "1.25rem",
  size2xl: "1.5rem",
  size3xl: "1.875rem",
  size4xl: "2.25rem",
  size5xl: "3rem",
  size6xl: "3.75rem",
  weightNormal: 400,
  weightMedium: 500,
  weightSemibold: 600,
  weightBold: 700,
  lineHeightTight: 1.2,
  lineHeightSnug: 1.375,
  lineHeightNormal: 1.5,
  lineHeightRelaxed: 1.625,
  lineHeightLoose: 2,
} as const;

export const spacing = {
  px: "1px",
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
} as const;

export const radii = {
  none: "0",
  sm: "var(--glu-radius-sm)",
  md: "var(--glu-radius-md)",
  lg: "var(--glu-radius-lg)",
  xl: "var(--glu-radius-xl)",
  "2xl": "var(--glu-radius-2xl)",
  full: "var(--glu-radius-full)",
} as const;

export const shadows = {
  sm: "var(--glu-shadow-sm)",
  md: "var(--glu-shadow-md)",
  lg: "var(--glu-shadow-lg)",
  xl: "var(--glu-shadow-xl)",
} as const;

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

export const layout = {
  containerMax: "1200px",
  sectionPaddingY: "5rem",
  sectionPaddingYSm: "3rem",
  navHeight: "72px",
} as const;
