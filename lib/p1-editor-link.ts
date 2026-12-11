import { editorSiteUrl } from "@pantheon-systems/p1-next-sdk/config";

export function p1EditorLink(): string {
  const siteId = process.env.NEXT_PUBLIC_CSS_SITE_ID;
  if (!siteId) return "/p1";
  try {
    return editorSiteUrl(siteId);
  } catch {
    return "/p1";
  }
}
