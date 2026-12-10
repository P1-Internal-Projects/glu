import catalog from "../../library/catalog.json";

export type Block = (typeof catalog.blocks)[number];
export const CATALOG = catalog;

export const CATEGORY_LABELS: Record<string, string> = {
  attention: "Attention",
  trust: "Trust",
  value: "Value",
  showcase: "Showcase",
  convert: "Convert",
  editorial: "Editorial",
};

export const REGISTRY_SNIPPET = `"registries": {
  "@glu": "{origin}/r/{name}.json"
}`;

/** The blocks draw imagery with next/image from the P1 media CDN and the stock library. */
export const IMAGES_SNIPPET = `images: {
  remotePatterns: [
    { protocol: "https", hostname: "media.p1.pantheon.io" },
    { protocol: "https", hostname: "images.unsplash.com" },
  ],
}`;
