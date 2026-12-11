/**
 * The home page's state before any content exists — a freshly scaffolded site,
 * or one with no backend configured yet.
 */

import { WelcomeBlockRender } from "../components/puck/welcome-block-render";
import { p1EditorLink } from "../lib/p1-editor-link";

export function WelcomeBlock() {
  return (
    <WelcomeBlockRender
      heading="Welcome to your new Pantheon P1 Site."
      description="You just created this new site from Pantheon P1 starter kit, congrats! You'll need a Pantheon P1 user account to edit it and create new pages."
      ctaLabel="Open in the P1 editor"
      ctaHref={p1EditorLink()}
      footnote="Visit [P1 documentation](https://docs.pantheon.io) for more information."
      showLogo={true}
    />
  );
}
