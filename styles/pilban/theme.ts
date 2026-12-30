import { FontId, fontPreset } from "../../core/fonts";
import { Story } from "../../core/types";

/**
 * pilban — comedic/explainer storytelling reel style inspired by Pilban videos,
 * built for full-color 3D clay/felt caveman characters.
 *
 * Signature visual rhythm:
 *  - Pure white (#FFFFFF) "no-background" cutout stages alternating with
 *  - Full-bleed atmospheric / media scenes,
 *  - Sharp split-screen & feathered memory blends,
 *  - Progressive stacks, collages, bar charts, price cards, and white-outlined pop-up stickers,
 *  - DastNevis handwritten Persian font + IRANYekanX for numbers/Latin.
 */
export const W = 1080;
export const H = 1920;

const THEMES = {
  /** Default Pilban palette — crisp pure white cutouts + warm sunset/ochre accents. */
  default: {
    white: "#FFFFFF",
    cream: "#FFFBF5",
    dark: "#0E0D14",
    darkSoft: "#1B1826",
    ink: "#141414",
    inkMuted: "#5A554E",
    textLight: "#FFFFFF",
    strokeDark: "#0E0D14",
    highlight: "#FFD84A",
    markText: "#141414",
    accent: "#E87A3E",
    accentAlt: "#2B7A9B",
    good: "#2EAD63",
    bad: "#E84D43",
    brandBg: "#F3D349",
    chapterTop: "#4B3B78",
    chapterMid: "#B65B7A",
    chapterBot: "#F69B56",
  },
  /** Warm prehistoric parchment palette (slightly warmer white cutouts). */
  warm: {
    white: "#FFFDF9",
    cream: "#FAF3E8",
    dark: "#1A1412",
    darkSoft: "#2A211D",
    ink: "#1F1916",
    inkMuted: "#6B5E54",
    textLight: "#FFFFFF",
    strokeDark: "#140F0D",
    highlight: "#FFCF4A",
    markText: "#1F1916",
    accent: "#D96B38",
    accentAlt: "#4B7F52",
    good: "#3C9960",
    bad: "#D94A40",
    brandBg: "#EFC84B",
    chapterTop: "#3F2E56",
    chapterMid: "#A8565C",
    chapterBot: "#EE9B52",
  },
};

export type ThemeId = keyof typeof THEMES;
export const DEFAULT_THEME: ThemeId = "default";
export const DEFAULT_FONT: FontId = "dast-nevis";

const baseFont = fontPreset(DEFAULT_FONT, DEFAULT_FONT);

export const T = {
  ...THEMES[DEFAULT_THEME],
  font: baseFont.family,
  fontWeight: baseFont.weight,
  fontSizeScale: baseFont.size,
  fontSans: baseFont.family,
  captionSize: 66 * baseFont.size,
  titleSize: 108 * baseFont.size,
  cx: W / 2,
  cy: H / 2,
};

export const applyStory = (s: Story) => {
  const theme = THEMES[(s.theme ?? DEFAULT_THEME) as ThemeId];
  if (!theme) throw new Error(`pilban: unknown theme "${s.theme}". Available: ${Object.keys(THEMES).join(", ")}`);
  const f = fontPreset(s.font, DEFAULT_FONT);
  Object.assign(T, theme, {
    font: f.family,
    fontSans: f.family,
    fontWeight: f.weight,
    fontSizeScale: f.size,
    captionSize: 66 * f.size,
    titleSize: 108 * f.size,
  });
};

export type SceneProps = {
  f: number;
  dur: number;
  p: Record<string, unknown>;
  /** Active caption text from beat (if the scene renders its own positioned caption). */
  caption?: string;
  captionPos?: "top" | "bottom";
  /** Local frame & duration of current caption page. */
  capF: number;
  capDur: number;
};

export type SceneDef = {
  Component: React.FC<SceneProps>;
  /**
   * "auto" = Frame renders caption automatically using `captionMode` & `defaultCaptionY`.
   * "custom" = Scene renders the caption itself (e.g. split-top on the divider line, cover, chapter, outro).
   */
  captionHandling?: "auto" | "custom";
  captionMode?: "dark-on-light" | "stroke" | "hero";
  defaultCaptionY?: number;
};

/** Format number with Persian digits. */
export const fa = (n: number) => Math.round(n).toLocaleString("fa-IR");
