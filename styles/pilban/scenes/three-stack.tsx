import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { PilbanImage, cameraTransform } from "../kit";
import { SceneDef, T } from "../theme";

type StackItem = { id?: string; label?: string; at?: number };

/**
 * three-stack — 3 horizontal media strips stacked vertically (shots 10, 20).
 * Strips appear progressively one-by-one synced to narration (or all at once if at=0).
 *
 * props:
 *  - items: StackItem[]   up to 3 items: [{ id, label, at }] (at in seconds)
 */
export const threeStack: SceneDef = {
  captionHandling: "auto",
  captionMode: "stroke",
  defaultCaptionY: 240,
  Component: ({ f, dur, p }) => {
    const items = ((p.items as StackItem[]) ?? [{}, {}, {}]).slice(0, 3);
    const stripH = 1920 / 3;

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
          const startF = Math.round((item.at ?? i * 0.7) * FPS);
          const localF = f - startF;
          if (localF < 0) return null;
          const enterP = tween(localF, 0, 8, 0, 1, ease.out);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: Math.round(i * stripH),
                height: Math.ceil(stripH),
                overflow: "hidden",
                opacity: enterP,
                transform: `translateY(${mix(28, 0, enterP)}px)`,
                borderBottom: i < 2 ? "4px solid #0E0D14" : "none",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  transform: cameraTransform(localF, Math.max(15, dur - startF), "zoom-in", 0.07),
                }}
              >
                <PilbanImage
                  id={item.id}
                  label={item.label ?? `ردیف ${i + 1}`}
                  fit="cover"
                  darkPlaceholder
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  },
};
