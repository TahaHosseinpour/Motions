import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { PilbanCaption, PilbanImage } from "../kit";
import { SceneDef, T } from "../theme";

type CollageItem = { id?: string; label?: string; at?: number };

// 6 asymmetric Pilban-style grid tiles (shots 12 & 13)
const SLOTS: Array<{ x: number; y: number; w: number; h: number; rot: number }> = [
  { x: 24, y: 40, w: 460, h: 480, rot: -1.2 },
  { x: 510, y: 40, w: 546, h: 480, rot: 1.0 },
  { x: 24, y: 550, w: 510, h: 740, rot: 0.8 },
  { x: 556, y: 550, w: 500, h: 860, rot: -1.0 },
  { x: 24, y: 1320, w: 510, h: 550, rot: -0.8 },
  { x: 556, y: 1435, w: 500, h: 440, rot: 1.2 },
];

/**
 * collage — Pilban's rapid-fire 6-tile media collage + giant punchline overlay
 * (shots 12 & 13: "پرواز، شکار، دور دور، غواصی... در GTA هر کاری بخواهی می‌توانی بکنی").
 *
 * props:
 *  - items: CollageItem[]  up to 6 items: [{ id, label, at }]
 *  - overlayText?: string  giant centered stroked punchline appearing after tiles
 *  - overlayAt?: number    seconds when giant overlay pops in (default 2.4)
 */
export const collage: SceneDef = {
  captionHandling: "custom",
  Component: ({ f, dur, p, caption, capF, capDur }) => {
    const items = ((p.items as CollageItem[]) ?? Array.from({ length: 6 }, () => ({}))).slice(0, 6);
    const overlayText = p.overlayText as string | undefined;
    const overlayFrame = Math.round(((p.overlayAt as number) ?? 2.4) * FPS);

    const overP = overlayText ? tween(f, overlayFrame, overlayFrame + 11, 0, 1, ease.back) : 0;
    const dimP = overlayText ? tween(f, overlayFrame, overlayFrame + 12, 0, 0.35) : 0;

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: T.dark,
          overflow: "hidden",
        }}
      >
        {items.map((item, i) => {
          const slot = SLOTS[i];
          const startF = Math.round((item.at ?? i * 0.35) * FPS);
          const localF = f - startF;
          if (localF < 0) return null;
          const popP = tween(localF, 0, 9, 0, 1, ease.back);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: slot.x,
                top: slot.y,
                width: slot.w,
                height: slot.h,
                borderRadius: 18,
                overflow: "hidden",
                boxShadow: "0 12px 30px rgba(0,0,0,0.45)",
                transform: `scale(${mix(0.65, 1, popP)}) rotate(${slot.rot}deg)`,
                opacity: Math.min(1, popP * 1.5),
              }}
            >
              <PilbanImage
                id={item.id}
                label={item.label ?? `آیتم ${i + 1}`}
                fit="cover"
                darkPlaceholder
              />
            </div>
          );
        })}

        {/* Subtle dim when punchline overlay lands */}
        {dimP > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `rgba(14,13,20,${dimP.toFixed(3)})`,
              pointerEvents: "none",
              zIndex: 20,
            }}
          />
        )}

        {/* Normal top/page caption while items are building (hides once giant overlay takes over) */}
        {caption && (!overlayText || f < overlayFrame) && (
          <PilbanCaption
            text={caption}
            f={capF}
            dur={capDur}
            y={250}
            mode="stroke"
            size={66 * T.fontSizeScale}
          />
        )}

        {/* Giant centered stroked punchline (shot 13) */}
        {overlayText && f >= overlayFrame && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 60px",
              zIndex: 35,
              transform: `scale(${mix(0.76, 1, overP)})`,
              opacity: Math.min(1, overP * 1.4),
            }}
          >
            <div
              style={{
                direction: "rtl",
                textAlign: "center",
                fontFamily: T.font,
                fontSize: 108 * T.fontSizeScale,
                lineHeight: 1.38,
                color: T.textLight,
                whiteSpace: "pre-line",
                textShadow:
                  "-6px -6px 0 #0E0D14, 6px -6px 0 #0E0D14, -6px 6px 0 #0E0D14, 6px 6px 0 #0E0D14, 0 -7px 0 #0E0D14, 0 7px 0 #0E0D14, -7px 0 0 #0E0D14, 7px 0 0 #0E0D14, 0 12px 32px rgba(0,0,0,0.65)",
              }}
            >
              {overlayText}
            </div>
          </div>
        )}
      </div>
    );
  },
};
