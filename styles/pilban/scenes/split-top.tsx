import React from "react";
import { CameraMotion, PilbanCaption, PilbanImage, cameraTransform } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * split-top — Pilban's iconic split-screen gag (shots 05, 06, 07).
 * Top ~34% shows real footage / environment / gameplay; bottom ~66% is PURE WHITE
 * with our character reacting/playing; caption sits directly across the dividing line
 * with thick dark outline!
 *
 * props:
 *  - topId?: string          top strip media asset id
 *  - topLabel?: string       placeholder label for top strip
 *  - bottomId?: string       bottom character cutout asset id (pure white/transparent bg)
 *  - bottomLabel?: string    placeholder label for character
 *  - ratio?: number          height ratio of top media strip (default 0.34)
 *  - topMotion?: CameraMotion     default "zoom-in"
 *  - bottomMotion?: CameraMotion  default "float"
 */
export const splitTop: SceneDef = {
  captionHandling: "custom",
  Component: ({ f, dur, p, caption, capF, capDur }) => {
    const topId = p.topId as string | undefined;
    const topLabel = p.topLabel as string | undefined;
    const bottomId = p.bottomId as string | undefined;
    const bottomLabel = p.bottomLabel as string | undefined;
    const ratio = (p.ratio as number) ?? 0.34;
    const topMotion = (p.topMotion as CameraMotion) ?? "zoom-in";
    const bottomMotion = (p.bottomMotion as CameraMotion) ?? "float";

    const splitY = Math.round(1920 * ratio);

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
        {/* Top context / media strip */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: splitY,
            overflow: "hidden",
            background: T.dark,
          }}
        >
          <div style={{ width: "100%", height: "100%", transform: cameraTransform(f, dur, topMotion, 0.08) }}>
            <PilbanImage id={topId} label={topLabel ?? "تصویر یا محیط بالا"} fit="cover" darkPlaceholder />
          </div>
        </div>

        {/* Bottom pure-white stage with character */}
        <div
          style={{
            position: "absolute",
            left: 90,
            right: 90,
            top: splitY + 80,
            bottom: 110,
            transform: cameraTransform(f, dur, bottomMotion, 0.03),
            transformOrigin: "center bottom",
          }}
        >
          <PilbanImage id={bottomId} label={bottomLabel ?? "کاراکتر روی سفید"} fit="contain" />
        </div>

        {/* Signature caption straddling the exact split line */}
        {caption && (
          <PilbanCaption
            text={caption}
            f={capF}
            dur={capDur}
            y={splitY + 12}
            mode="stroke"
            size={64 * T.fontSizeScale}
          />
        )}
      </div>
    );
  },
};
