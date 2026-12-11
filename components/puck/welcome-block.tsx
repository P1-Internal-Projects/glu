import { WelcomeBlockRender } from "./welcome-block-render";

export const welcomeBlock = {
  label: "P1 Welcome",
  fields: {
    heading: { type: "text" as const, label: "Heading", metadata: { search: { index: true } } },
    description: { type: "textarea" as const, label: "Description", metadata: { search: { index: true } } },
    ctaLabel: { type: "text" as const, label: "Primary button label" },
    ctaHref: { type: "text" as const, label: "Primary button link" },
    footnote: { type: "textarea" as const, label: "Footnote", metadata: { search: { index: true } } },
    showLogo: {
      type: "radio" as const,
      label: "Show P1 logo",
      options: [
        { label: "Yes", value: true },
        { label: "No", value: false },
      ],
    },
  },
  defaultProps: {
    heading: "Welcome to your new Pantheon P1 Site.",
    description:
      "You just created this new site from Pantheon P1 starter kit, congrats! You'll need a Pantheon P1 user account to edit it and create new pages.",
    ctaLabel: "Open in the P1 editor",
    ctaHref: "/p1",
    footnote:
      "Visit [P1 documentation](https://docs.pantheon.io) for more information.",
    showLogo: true,
  },
  render: WelcomeBlockRender,
};
