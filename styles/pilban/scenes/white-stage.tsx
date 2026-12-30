import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { CameraMotion, PilbanImage, cameraTransform } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * white-stage — Pilban's signature "no background" pure-white cutout scene
 * (shots 04, 11, 14, 16, 17, 24, 26).
 *
 * Pure #FFFFFF background, black handwritten caption at top, character/object centered
 * (or aligned left/right for dialogue), with slow zoom-in/float and optional 2nd prop pop-in.
 *
 * props:
 *  - id?: string             main character or object asset id (pure white/transparent bg)
 *  - label?: string          placeholder description if image isn't ready
 *  - secondId?: string       optional second prop that pops in mid-beat (like kidney X-ray next to piggy bank)
 *  - secondLabel?: string    placeholder label for 2nd prop
 *  - secondAt?: number       seconds when 2nd prop pops in (default 1.5)
 *  - motion?: CameraMotion   default "zoom-in"
 *  - zoom?: number           zoom intensity (default 0.06)
 *  - align?: "center" | "right" | "left"  horizontal alignment (default "center")
 *  - size?: number           width/height of main visual box in px (default 860)
 *  - pop?: boolean           whether main object pops in on frame 0 (default false)
 */
export const whiteStage: SceneDef = {
  captionHandling: "auto",
  captionMode: "dark-on-light",
  defaultCaptionY: 250,
  Component: ({ f, dur, p }) => {
    const id = p.id as string | undefined;
    const label = p.label as string | undefined;
    const secondId = p.secondId as string | undefined;
    const secondLabel = p.secondLabel as string | undefined;
    const secondFrame = Math.round(((p.secondAt as number) ?? 1.5) * FPS);
    const motion = (p.motion as CameraMotion) ?? "zoom-in";
    const zoom = (p.zoom as number) ?? 0.06;
    const align = (p.align as "center" | "right" | "left") ?? "center";
    const size = (p.size as number) ?? 860;
    const pop = Boolean(p.pop);

    const enterP = pop ? tween(f, 0, 10, 0, 1, ease.back) : 1;
    const secondP = secondId ? tween(f, secondFrame, secondFrame + 11, 0, 1, ease.back) : 0;

    // If a second prop pops in, nudge the main prop slightly to the left to make balanced room
    const shiftX = secondId ? mix(0, -170, tween(f, secondFrame, secondFrame + 14, 0, 1, ease.out)) : 0;
    const baseLeft =
      align === "right"
        ? 1080 - size + 80
        : align === "left"
          ? -80
          : (1080 - size) / 2;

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
        {/* Main subject */}
        <div
          style={{
            position: "absolute",
            left: baseLeft + shiftX,
            top: 1020 - size / 2,
            width: size,
            height: size,
            transform: `${cameraTransform(f, dur, motion, zoom)} scale(${mix(0.75, 1, enterP)})`,
            opacity: Math.min(1, enterP * 1.5),
            transformOrigin: "center center",
          }}
        >
          <PilbanImage id={id} label={label} fit="contain" />
        </div>

        {/* Optional 2nd prop popping in (e.g. shot 24: piggy bank + kidney X-ray) */}
        {secondId && f >= secondFrame && (
          <div
            style={{
              position: "absolute",
              right: 70,
              top: 980,
              width: 440,
              height: 440,
              transform: `scale(${secondP}) rotate(${mix(-10, 4, secondP)}deg)`,
              opacity: Math.min(1, secondP * 1.5),
              transformOrigin: "center center",
            }}
          >
            <PilbanImage id={secondId} label={secondLabel} fit="contain" />
          </div>
        )}
      </div>
    );
  },
};
