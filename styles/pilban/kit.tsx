import React, { useContext } from "react";
import { Img, staticFile } from "remotion";
import { AssetBaseContext, AssetsContext } from "../../core/AssetImage";
import { ease, mix, tween } from "../../core/anim";
import { stripDiacritics } from "../../core/text";
import { T } from "./theme";

export type CameraMotion = "zoom-in" | "zoom-out" | "dramatic-zoom" | "pan-left" | "pan-right" | "pan-up" | "float" | "none";

/** Compute smooth Pilban-style camera transform over [0..dur]. */
export const cameraTransform = (
  f: number,
  dur: number,
  motion: CameraMotion = "zoom-in",
  amount = 0.08,
): string => {
  const t = Math.max(0, Math.min(1, dur > 1 ? f / (dur - 1) : 0));
  switch (motion) {
    case "zoom-in": {
      const s = 1 + amount * t;
      return `scale(${s.toFixed(4)})`;
    }
    case "dramatic-zoom": {
      const s = 1 + Math.max(amount, 0.16) * ease.inOut(t);
      return `scale(${s.toFixed(4)})`;
    }
    case "zoom-out": {
      const s = 1 + amount * (1 - ease.out(Math.min(1, t * 2.2)));
      return `scale(${s.toFixed(4)})`;
    }
    case "pan-left": {
      const s = 1 + amount + 0.04;
      const dx = mix(36, -36, t);
      return `translateX(${dx.toFixed(1)}px) scale(${s.toFixed(4)})`;
    }
    case "pan-right": {
      const s = 1 + amount + 0.04;
      const dx = mix(-36, 36, t);
      return `translateX(${dx.toFixed(1)}px) scale(${s.toFixed(4)})`;
    }
    case "pan-up": {
      const s = 1 + amount + 0.04;
      const dy = mix(36, -36, t);
      return `translateY(${dy.toFixed(1)}px) scale(${s.toFixed(4)})`;
    }
    case "float": {
      const dy = Math.sin((f / 30) * Math.PI * 1.4) * 8;
      const s = 1 + 0.03 * t;
      return `translateY(${dy.toFixed(1)}px) scale(${s.toFixed(4)})`;
    }
    case "none":
    default:
      return "none";
  }
};

/**
 * Full-color image asset renderer for `pilban`.
 * Supports PNG/JPG/WebP from `outputs/<project>/assets/<id>.png` (or static fallback).
 * If the asset is not yet generated, renders a clean styled placeholder card so previews never fail.
 */
export const PilbanImage: React.FC<{
  id?: string;
  label?: string;
  fit?: "contain" | "cover";
  style?: React.CSSProperties;
  stickerOutline?: boolean;
  darkPlaceholder?: boolean;
}> = ({ id, label, fit = "contain", style, stickerOutline, darkPlaceholder }) => {
  const available = useContext(AssetsContext);
  const baseUrl = useContext(AssetBaseContext);
  const has = Boolean(id && available.includes(id));

  const stickerFilter = stickerOutline
    ? "drop-shadow(0 0 0 #FFFFFF) drop-shadow(5px 0 0 #FFFFFF) drop-shadow(-5px 0 0 #FFFFFF) drop-shadow(0 5px 0 #FFFFFF) drop-shadow(0 -5px 0 #FFFFFF) drop-shadow(4px 4px 0 #FFFFFF) drop-shadow(-4px -4px 0 #FFFFFF) drop-shadow(4px -4px 0 #FFFFFF) drop-shadow(-4px 4px 0 #FFFFFF) drop-shadow(0 12px 24px rgba(0,0,0,0.45))"
    : undefined;

  if (has && id) {
    const src = baseUrl ? `${baseUrl}/${id}.png` : staticFile(`assets/${id}.png`);
    return (
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
          filter: stickerFilter,
          ...style,
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        borderRadius: fit === "cover" ? 0 : 28,
        border: `3px dashed ${darkPlaceholder ? "rgba(255,255,255,0.28)" : "rgba(20,20,20,0.22)"}`,
        background: darkPlaceholder
          ? "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))"
          : "linear-gradient(145deg, #FBF6EE, #F3E9DA)",
        color: darkPlaceholder ? "rgba(255,255,255,0.75)" : T.inkMuted,
        padding: 28,
        boxSizing: "border-box",
        textAlign: "center",
        ...style,
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: darkPlaceholder ? "rgba(255,255,255,0.12)" : "rgba(232,122,62,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: T.fontSans,
          fontSize: 30,
          fontWeight: 700,
          color: darkPlaceholder ? "#FFFFFF" : T.accent,
        }}
      >
        🎨
      </div>
      <div style={{ fontFamily: T.fontSans, fontSize: 28, fontWeight: 700, direction: "ltr" }}>
        {id ? `asset: ${id}` : "placeholder"}
      </div>
      {label && (
        <div style={{ fontFamily: T.font, fontSize: 34, direction: "rtl", lineHeight: 1.4, opacity: 0.9 }}>
          {label}
        </div>
      )}
    </div>
  );
};

/** 8-way crisp dark outline shadow matching Pilban's white-on-busy-media typography. */
const PILBAN_STROKE_SHADOW = [
  "-4px -4px 0 #0E0D14",
  "4px -4px 0 #0E0D14",
  "-4px 4px 0 #0E0D14",
  "4px 4px 0 #0E0D14",
  "0 -5px 0 #0E0D14",
  "0 5px 0 #0E0D14",
  "-5px 0 0 #0E0D14",
  "5px 0 0 #0E0D14",
  "0 8px 20px rgba(0,0,0,0.45)",
].join(", ");

/**
 * Pilban-style RTL Caption.
 * - `dark-on-light`: clean black DastNevis text on pure white background (scenes 04, 11, 14, 16, 17, 19, 24, 25, 26).
 * - `stroke`: white DastNevis text with crisp thick dark outline (scenes 02, 03, 05-07, 09, 10, 13, 15, 22, 27).
 * - `hero`: large centered white DastNevis title with soft shadow (scenes 01, 08, 21, 28).
 *
 * Supports `*highlighted*` spans and `\n` line breaks.
 */
export const PilbanCaption: React.FC<{
  text: string;
  f: number;
  dur: number;
  y?: number;
  mode?: "dark-on-light" | "stroke" | "hero";
  size?: number;
  maxWidth?: number;
  animate?: "pop" | "fade" | "none";
  color?: string;
}> = ({
  text,
  f,
  dur,
  y = 260,
  mode = "dark-on-light",
  size,
  maxWidth = 920,
  animate = "pop",
  color,
}) => {
  const fontSize = size ?? (mode === "hero" ? T.titleSize : T.captionSize);
  const inP = animate === "none" ? 1 : tween(f, 0, 9, 0, 1, animate === "pop" ? ease.back : ease.out);
  const outP = dur > 14 ? tween(f, dur - 4, dur, 1, 0) : 1;
  const scale = animate === "pop" ? mix(0.86, 1, inP) : 1;
  const dy = animate === "fade" ? mix(16, 0, inP) : 0;

  const textColor =
    color ?? (mode === "dark-on-light" ? T.ink : T.textLight);

  const textShadow =
    mode === "stroke"
      ? PILBAN_STROKE_SHADOW
      : mode === "hero"
        ? "0 6px 24px rgba(0,0,0,0.35)"
        : "none";

  const lines = stripDiacritics(text).split("\n");

  const renderLine = (line: string, li: number) => {
    const tokens = line.split(/(\*[^*]+\*)/g).filter(Boolean);
    return (
      <div key={li} style={{ marginBottom: li < lines.length - 1 ? 6 : 0 }}>
        {tokens.map((tok, ti) => {
          const isMark = tok.startsWith("*") && tok.endsWith("*") && tok.length > 2;
          if (!isMark) return <React.Fragment key={ti}>{tok}</React.Fragment>;
          const inner = tok.slice(1, -1);
          return (
            <span
              key={ti}
              style={{
                display: "inline-block",
                padding: "0 12px",
                margin: "0 4px",
                borderRadius: 12,
                background: T.highlight,
                color: T.markText,
                textShadow: "none",
              }}
            >
              {inner}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: y,
        transform: `translateY(-50%) translateY(${dy}px) scale(${scale})`,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: Math.min(1, inP * 1.4) * outP,
        zIndex: 30,
      }}
    >
      <div
        style={{
          direction: "rtl",
          textAlign: "center",
          maxWidth,
          padding: "0 36px",
          fontFamily: T.font,
          fontSize,
          fontWeight: T.fontWeight,
          lineHeight: 1.42,
          color: textColor,
          textShadow,
        }}
      >
        {lines.map(renderLine)}
      </div>
    </div>
  );
};

/** Subtle organic paper/speckle texture for Pilban chapter & outro cards. */
export const TextureOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => (
  <svg
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity }}
    viewBox="0 0 1080 1920"
  >
    <filter id="pilban-grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="1080" height="1920" filter="url(#pilban-grain)" />
  </svg>
);
