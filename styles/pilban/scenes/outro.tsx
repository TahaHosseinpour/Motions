import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { PilbanImage, TextureOverlay } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * outro — Pilban signature textured brand end-card (shot 29).
 * Warm yellow textured background, circular white character badge with thick dark ink border,
 * main sign-off line + delayed witty sub-line, and a sleek black brand pill at the bottom.
 *
 * props:
 *  - id?: string          character portrait/mascot asset id
 *  - title?: string       main closing line (e.g. "بیدار باد غارنشین!")
 *  - subtitle?: string    delayed joke / CTA line (e.g. "بیچاره بقیه!")
 *  - subtitleAt?: number  seconds until subtitle pops in (default 1.3)
 *  - brand?: string       bottom pill text (default "Designed with Motions")
 *  - bgColor?: string     optional override for brandBg
 */
export const outro: SceneDef = {
  captionHandling: "custom",
  Component: ({ f, p, caption }) => {
    const id = p.id as string | undefined;
    const title = (p.title as string) ?? caption ?? "تا قسمت بعد!";
    const subtitle = p.subtitle as string | undefined;
    const subFrame = Math.round(((p.subtitleAt as number) ?? 1.3) * FPS);
    const brand = (p.brand as string) ?? "CAVEMAN MOTION";
    const bgColor = (p.bgColor as string) ?? T.brandBg;

    const badgeP = tween(f, 0, 14, 0, 1, ease.back);
    const titleP = tween(f, 6, 16, 0, 1, ease.out);
    const subP = tween(f, subFrame, subFrame + 10, 0, 1, ease.back);

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: bgColor,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "160px 64px",
          boxSizing: "border-box",
        }}
      >
        <TextureOverlay opacity={0.14} />

        {/* Circular white-bordered mascot emblem */}
        <div
          style={{
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "#FFFFFF",
            border: `10px solid ${T.ink}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.16)",
            overflow: "hidden",
            transform: `scale(${mix(0.6, 1, badgeP)})`,
            opacity: Math.min(1, badgeP * 1.5),
            padding: 24,
            boxSizing: "border-box",
            zIndex: 10,
          }}
        >
          <PilbanImage id={id} label="کاراکتر اندکارد" fit="contain" />
        </div>

        {/* Main closing text */}
        <div
          style={{
            marginTop: 58,
            direction: "rtl",
            textAlign: "center",
            fontFamily: T.font,
            fontSize: 92 * T.fontSizeScale,
            color: T.ink,
            opacity: titleP,
            transform: `translateY(${mix(18, 0, titleP)}px)`,
            zIndex: 10,
          }}
        >
          {title}
        </div>

        {/* Delayed witty sub-line */}
        <div
          style={{
            minHeight: 88,
            marginTop: 18,
            direction: "rtl",
            textAlign: "center",
            fontFamily: T.font,
            fontSize: 64 * T.fontSizeScale,
            color: T.ink,
            opacity: subtitle && f >= subFrame ? Math.min(1, subP * 1.4) : 0,
            transform: `scale(${mix(0.84, 1, subP)})`,
            zIndex: 10,
          }}
        >
          {subtitle ?? ""}
        </div>

        {/* Bottom brand pill */}
        <div
          style={{
            marginTop: 72,
            background: "#0E0D14",
            color: "#FFFFFF",
            fontFamily: T.font,
            fontSize: 40 * T.fontSizeScale,
            fontWeight: T.fontWeight,
            letterSpacing: "0.02em",
            padding: "14px 42px",
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            gap: 16,
            zIndex: 10,
          }}
        >
          <span style={{ color: bgColor, fontSize: 32 }}>◉</span>
          <span>{brand}</span>
        </div>
      </div>
    );
  },
};
