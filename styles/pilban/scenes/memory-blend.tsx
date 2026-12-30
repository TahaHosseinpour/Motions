import React from "react";
import { CameraMotion, PilbanCaption, PilbanImage, cameraTransform } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * memory-blend — Pilban's soft-feathered flashback / dream overlay (shot 15).
 * Top half shows a memory/story visual that feathers smoothly into pure white,
 * with the narrating character resting on the white bottom half.
 *
 * props:
 *  - topId?: string          memory/flashback image asset id
 *  - topLabel?: string       placeholder label
 *  - bottomId?: string       foreground character asset id (pure white/transparent bg)
 *  - bottomLabel?: string    placeholder label
 *  - topMotion?: CameraMotion  default "zoom-in"
 */
export const memoryBlend: SceneDef = {
  captionHandling: "custom",
  Component: ({ f, dur, p, caption, capF, capDur }) => {
    const topId = p.topId as string | undefined;
    const topLabel = p.topLabel as string | undefined;
    const bottomId = p.bottomId as string | undefined;
    const bottomLabel = p.bottomLabel as string | undefined;
    const topMotion = (p.topMotion as CameraMotion) ?? "zoom-in";

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: T.white,
          overflow: "hidden",
        }}
      >
        {/* Top memory visual */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 1120,
            overflow: "hidden",
            background: T.dark,
          }}
        >
          <div style={{ width: "100%", height: "100%", transform: cameraTransform(f, dur, topMotion, 0.08) }}>
            <PilbanImage id={topId} label={topLabel ?? "خاطره / تصویر بالا"} fit="cover" darkPlaceholder />
          </div>
          {/* Soft white feathered gradient melting into the white stage below */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 440,
              background: `linear-gradient(180deg, rgba(255,255,255,0) 0%, ${T.white} 88%, ${T.white} 100%)`,
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Bottom character overlapping the soft feather */}
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            bottom: 40,
            height: 1020,
            transform: cameraTransform(f, dur, "float", 0.03),
            transformOrigin: "center bottom",
          }}
        >
          <PilbanImage id={bottomId} label={bottomLabel ?? "کاراکتر در حال تعریف"} fit="contain" />
        </div>

        {caption && (
          <PilbanCaption
            text={caption}
            f={capF}
            dur={capDur}
            y={250}
            mode="stroke"
            size={64 * T.fontSizeScale}
          />
        )}
      </div>
    );
  },
};
