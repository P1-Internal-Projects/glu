import { describe, expect, it } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GLUStatsBarComponent, type GLUStatsBarProps } from "../components/puck/glu-stats-bar";

const html = (background: GLUStatsBarProps["background"]) =>
  renderToStaticMarkup(<GLUStatsBarComponent heading="By the numbers" stats={[{ value: "15,000", label: "Students" }]} background={background} />);

describe("GLUStatsBar backgrounds", () => {
  it.each([
    ["crimson", "var(--glu-crimson)"],
    ["navy", "var(--glu-crimson)"], // legacy stored value — still renders crimson
    ["crimsonDark", "var(--glu-crimson-dark)"],
    ["gold", "var(--glu-gold)"],
    ["white", "var(--glu-white)"],
  ] as const)("%s renders %s behind the whole bar", (background, token) => {
    expect(html(background)).toContain(`<section style="background-color:${token}`);
  });

  it("puts dark text on gold, where white would fail contrast", () => {
    const out = html("gold");
    expect(out).toContain("color:var(--glu-crimson-dark)"); // numbers
    expect(out).toContain("color:var(--glu-dark)"); // labels and heading
  });

  it("draws no separate box behind each number", () => {
    expect(html("white").match(/background-color/g)).toHaveLength(1);
  });
});
