import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { CameraMotion, PilbanCaption, PilbanImage, cameraTransform } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * full-bleed — Full-screen atmospheric illustration / close-up / dark hero scene
 * (shots 02, 03, 27).
 *
 * Supports slow push-in, dramatic close-up zoom, or subtle pan + crisp white stroked caption.
 * Optional 2nd-stage punchline text (like shot 27: "شترموز می‌گوید:" → "برای ۱۳ سال انتظار").
 *
 * props:
 *  - id?: string            full-bleed 9:16 image asset id
 *  - label?: string         placeholder label
 *  - motion?: CameraMotion  default "zoom-in" (use "dramatic-zoom" for close-ups like shot 03)
 *  - zoom?: number          default 0.08
 *  - textPos?: "top" | "center" | "bottom"  default "top"
 *  - punchline?: string     optional 2nd line popping in below main caption
 *  - punchlineAt?: number   seconds until punchline appears (default 1.2)
 *  - vignette?: boolean     add subtle dark vignette for readability (default true)
 */
export const fullBleed: SceneDef = {
  captionHandling: "custom",
  Component: ({ f, dur, p, caption, capF, capDur }) => {
    const id = p.id as string | undefined;
    const label = p.label as string | undefined;
    const motion = (p.motion as CameraMotion) ?? "zoom-in";
    const zoom = (p.zoom as number) ?? (motion === "dramatic-zoom" ? 0.16 : 0.08);
    const textPos = (p.textPos as "top" | "center" | "bottom") ?? "top";
    const punchline = p.punchline as string | undefined;
    const punchFrame = Math.round(((p.punchlineAt as number) ?? 1.2) * FPS);
    const vignette = p.vignette !== false;

    const captionY = textPos === "center" ? 980 : textPos === "bottom" ? 1420 : 250;
    const punchP = tween(f, punchFrame, punchFrame + 10, 0, 1, ease.back);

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
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: cameraTransform(f, dur, motion, zoom),
            transformOrigin: "center center",
          }}
        >
          <PilbanImage id={id} label={label} fit="cover" darkPlaceholder />
        </div>

        {vignette && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.45) 100%)",
              pointerEvents: "none",
            }}
          />
        )}

        {caption && (
          <PilbanCaption
            text={caption}
            f={capF}
            dur={capDur}
            y={captionY}
            mode="stroke"
            size={textPos === "center" ? 82 * T.fontSizeScale : T.captionSize}
          />
        )}

        {punchline && f >= punchFrame && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: captionY + 120,
              transform: `translateY(-50%) scale(${mix(0.82, 1, punchP)})`,
              opacity: Math.min(1, punchP * 1.4),
              textAlign: "center",
              direction: "rtl",
              padding: "0 48px",
              fontFamily: T.font,
              fontSize: 94 * T.fontSizeScale,
              color: T.textLight,
              textShadow:
                "-4px -4px 0 #0E0D14, 4px -4px 0 #0E0D14, -4px 4px 0 #0E0D14, 4px 4px 0 #0E0D14, 0 8px 22px rgba(0,0,0,0.5)",
              zIndex: 31,
            }}
          >
            {punchline}
          </div>
        )}
      </div>
    );
  },
};
