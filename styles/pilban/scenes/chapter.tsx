import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { PilbanImage, TextureOverlay, cameraTransform } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * chapter — Pilban full-bleed chapter divider / date card (shots 08, 21, 28).
 * Warm sunset/thematic gradient (or optional custom bg image), decorative side silhouettes,
 * and huge centered white handwritten text (optional 2nd line popping in below).
 *
 * props:
 *  - bgId?: string        optional custom background image asset id
 *  - title?: string       big main text (falls back to beat caption)
 *  - subtitle?: string    optional 2nd line appearing later (like "ساعت ۱۲ شب")
 *  - subtitleAt?: number  seconds until subtitle pops in (default 0.9)
 */
export const chapter: SceneDef = {
  captionHandling: "custom",
  Component: ({ f, dur, p, caption }) => {
    const bgId = p.bgId as string | undefined;
    const title = (p.title as string) ?? caption ?? "";
    const subtitle = p.subtitle as string | undefined;
    const subFrame = Math.round(((p.subtitleAt as number) ?? 0.9) * FPS);

    const inP = tween(f, 0, 12, 0, 1, ease.back);
    const subP = tween(f, subFrame, subFrame + 10, 0, 1, ease.back);
    const drift = mix(1.0, 1.05, Math.min(1, f / Math.max(1, dur - 1)));

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: `linear-gradient(180deg, ${T.chapterTop} 0%, ${T.chapterMid} 54%, ${T.chapterBot} 100%)`,
        }}
      >
        {bgId && (
          <div style={{ position: "absolute", inset: 0, transform: cameraTransform(f, dur, "zoom-in", 0.05) }}>
            <PilbanImage id={bgId} fit="cover" darkPlaceholder />
          </div>
        )}

        {/* Decorative subtle side silhouettes (prehistoric leaves / palms feel) */}
        {!bgId && (
          <svg
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.22, pointerEvents: "none" }}
            viewBox="0 0 1080 1920"
          >
            <path d="M -40 1200 Q 120 960 280 900 Q 140 1040 40 1240 Z" fill="#1A1026" />
            <path d="M -60 980 Q 110 820 260 810 Q 130 920 10 1050 Z" fill="#1A1026" />
            <path d="M 1120 680 Q 940 520 790 540 Q 930 620 1060 760 Z" fill="#1A1026" />
            <path d="M 1120 880 Q 960 760 820 800 Q 950 860 1080 960 Z" fill="#1A1026" />
            <circle cx="540" cy="1440" r="340" fill="rgba(255,220,160,0.16)" />
          </svg>
        )}

        <TextureOverlay opacity={0.07} />

        {/* Big centered title */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 72px",
            transform: `scale(${mix(0.88, 1, inP) * drift})`,
            opacity: Math.min(1, inP * 1.4),
            zIndex: 20,
          }}
        >
          <div
            style={{
              direction: "rtl",
              textAlign: "center",
              fontFamily: T.font,
              fontSize: 112 * T.fontSizeScale,
              fontWeight: T.fontWeight,
              lineHeight: 1.4,
              color: T.textLight,
              textShadow: "0 8px 28px rgba(0,0,0,0.32)",
              whiteSpace: "pre-line",
            }}
          >
            {title}
          </div>

          {subtitle && f >= subFrame && (
            <div
              style={{
                marginTop: 28,
                direction: "rtl",
                textAlign: "center",
                fontFamily: T.font,
                fontSize: 72 * T.fontSizeScale,
                color: T.textLight,
                opacity: Math.min(1, subP * 1.4),
                transform: `scale(${mix(0.85, 1, subP)})`,
                textShadow: "0 6px 20px rgba(0,0,0,0.3)",
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
      </div>
    );
  },
};
