import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { CameraMotion, PilbanCaption, PilbanImage, TextureOverlay, cameraTransform } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * cover — Pilban opening title card (shot 01).
 * Full-bleed hero illustration with slow pull/push camera + 2-stage title & subtitle at top.
 *
 * props:
 *  - id?: string            hero artwork asset id (9:16)
 *  - title: string          big main title (e.g. "هوش مصنوعی")
 *  - subtitle?: string      delayed sub-line (e.g. "به زبان ساده")
 *  - subtitleAt?: number    seconds until subtitle pops in (default 0.9)
 *  - motion?: CameraMotion  default "zoom-out"
 */
export const cover: SceneDef = {
  captionHandling: "custom",
  Component: ({ f, dur, p, caption }) => {
    const id = p.id as string | undefined;
    const title = (p.title as string) ?? caption ?? "";
    const subtitle = p.subtitle as string | undefined;
    const subFrame = Math.round(((p.subtitleAt as number) ?? 0.9) * FPS);
    const motion = (p.motion as CameraMotion) ?? "zoom-out";

    const subP = tween(f, subFrame, subFrame + 10, 0, 1, ease.back);

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: `linear-gradient(180deg, ${T.chapterTop} 0%, ${T.chapterMid} 52%, ${T.chapterBot} 100%)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: cameraTransform(f, dur, motion, 0.06),
            transformOrigin: "center center",
          }}
        >
          <PilbanImage id={id} label="تصویر کاور (۹:۱۶)" fit="cover" darkPlaceholder />
        </div>

        {/* Subtle top gradient so white title always pops cleanly */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 620,
            background: "linear-gradient(180deg, rgba(14,13,20,0.48) 0%, rgba(14,13,20,0) 100%)",
            pointerEvents: "none",
          }}
        />

        <TextureOverlay opacity={0.05} />

        {title && (
          <PilbanCaption
            text={title}
            f={f}
            dur={dur}
            y={300}
            mode="hero"
            size={124 * T.fontSizeScale}
            animate="pop"
          />
        )}

        {subtitle && f >= subFrame && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 435,
              transform: `translateY(-50%) scale(${mix(0.84, 1, subP)})`,
              opacity: Math.min(1, subP * 1.4),
              textAlign: "center",
              direction: "rtl",
              fontFamily: T.font,
              fontSize: 78 * T.fontSizeScale,
              fontWeight: T.fontWeight,
              color: T.textLight,
              textShadow: "0 6px 24px rgba(0,0,0,0.45)",
              zIndex: 31,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    );
  },
};
