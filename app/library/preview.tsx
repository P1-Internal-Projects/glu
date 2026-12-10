"use client";

import React, { useEffect, useRef, useState } from "react";
import { STORY_MODULES } from "./stories";

type Story = { args?: Record<string, unknown>; name?: string };

/** Stories that exist to test edge cases rather than show the block off. */
const TEST_STORY = /Legacy|Invalid|RichMedia|NoImage|Empty|Broken|FromTemplate/;

/** The named story exports of a block's stories file, in file order. */
export function storiesFor(name: string): [string, Story][] {
  const mod = STORY_MODULES[name];
  if (!mod) return [];
  return Object.entries(mod).filter(
    ([key, value]) =>
      key !== "default" && !TEST_STORY.test(key) && typeof value === "object" && value !== null,
  ) as [string, Story][];
}

function StoryRender({ name, storyKey }: { name: string; storyKey?: string }) {
  const mod = STORY_MODULES[name];
  const stories = storiesFor(name);
  const story = stories.find(([k]) => k === storyKey)?.[1] ?? stories[0]?.[1];
  const Component = mod?.default.component as React.ComponentType<Record<string, unknown>> | undefined;
  if (!Component || !story) return null;
  return <Component {...(story.args ?? {})} />;
}

/** A block drawn at desktop width and scaled down to fit its card. */
export function Thumbnail({ name }: { name: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.28);
  // Drawn only in the browser: the stories render links and live media, and a
  // thumbnail has no reason to be in the server HTML.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1280));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={frame} className="lib-thumb" aria-hidden inert>
      <div className="lib-thumb-inner" style={{ transform: `scale(${scale})` }}>
        {mounted && <StoryRender name={name} />}
      </div>
    </div>
  );
}

/** Full-size preview with a switcher for the block's variants. */
export function FullPreview({ name }: { name: string }) {
  const stories = storiesFor(name);
  const [active, setActive] = useState(stories[0]?.[0]);
  return (
    <div>
      {stories.length > 1 && (
        <div className="lib-tabs" role="tablist">
          {stories.map(([key, story]) => (
            <button
              key={key}
              role="tab"
              aria-selected={key === active}
              className="lib-tab"
              onClick={() => setActive(key)}
            >
              {story.name ?? key.replace(/([a-z])([A-Z])/g, "$1 $2")}
            </button>
          ))}
        </div>
      )}
      <div className="lib-stage">
        <StoryRender key={active} name={name} storyKey={active} />
      </div>
    </div>
  );
}
