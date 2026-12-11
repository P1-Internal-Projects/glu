"use client";

import type { Data } from "@puckeditor/core";
import { RenderClient } from "@pantheon-systems/p1-next-sdk/render";
import type { PublishedPageLocalization } from "@pantheon-systems/p1-next-sdk";
import config from "../../puck.config";
import { LocaleSuggestion } from "../../components/locale-suggestion";
import { readLocaleFromPath } from "../../lib/locales";
import { filterMisplacedAnnouncementBanners } from "../../lib/announcement-placement";

export function Client({
  data,
  pageMetadata,
  localization,
}: {
  data: Data;
  pageMetadata?: {
    route: string;
    documentName?: string;
    pageType?: "page" | "template" | "override";
  };
  localization?: PublishedPageLocalization;
}) {
  /**
   * The chrome's language comes from the route, resolved here rather than from
   * the URL in the browser. The Puck root reads it off the root props, so the
   * published page never depends on a client hook to know which nav to draw —
   * and a document carrying no locale still renders the right one.
   */
  const locale = pageMetadata
    ? readLocaleFromPath(pageMetadata.route).locale
    : undefined;
  const localizedData = locale
    ? { ...data, root: { ...data.root, props: { ...data.root?.props, locale } } }
    : data;

  // A full-screen page is shown as-is, without the locale suggestion.
  const bare = (data.root?.props as { pageLayout?: string } | undefined)?.pageLayout === "bare";

  // This is the visitor-facing surface (editing happens in the P1 editor), so
  // enforcing the Announcement Banner's placement rule here — never applied
  // in the editor — is the one guard that always runs.
  const renderedData = {
    ...localizedData,
    content: filterMisplacedAnnouncementBanners(localizedData.content),
  };

  return (
    <>
      <RenderClient config={config} data={renderedData} />
      {localization && !bare && <LocaleSuggestion />}
    </>
  );
}
