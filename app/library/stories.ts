"use client";

/**
 * The gallery's previews are the Storybook stories GLU already maintains, so a
 * block looks the same here as in Storybook and on the site, with no sample
 * content written twice.
 */
import * as hero from "../../stories/glu-hero.stories";
import * as pageHero from "../../stories/glu-page-hero.stories";
import * as announcementBanner from "../../stories/glu-announcement-banner.stories";
import * as statsBar from "../../stories/glu-stats-bar.stories";
import * as testimonialSlider from "../../stories/glu-testimonial-slider.stories";
import * as featureSection from "../../stories/glu-feature-section.stories";
import * as timeline from "../../stories/glu-timeline.stories";
import * as factGrid from "../../stories/glu-fact-grid.stories";
import * as cardGrid from "../../stories/glu-card-grid.stories";
import * as slideshow from "../../stories/glu-slideshow.stories";
import * as video from "../../stories/glu-video.stories";
import * as ctaBanner from "../../stories/glu-cta-banner.stories";
import * as accordion from "../../stories/glu-accordion.stories";
import * as articleSection from "../../stories/glu-article-section.stories";

type StoryModule = Record<string, unknown> & { default: { component?: unknown } };

export const STORY_MODULES: Record<string, StoryModule> = {
  hero,
  "page-hero": pageHero,
  "announcement-banner": announcementBanner,
  "stats-bar": statsBar,
  "testimonial-slider": testimonialSlider,
  "feature-section": featureSection,
  timeline,
  "fact-grid": factGrid,
  "card-grid": cardGrid,
  slideshow,
  video,
  "cta-banner": ctaBanner,
  accordion,
  "article-section": articleSection,
} as unknown as Record<string, StoryModule>;
