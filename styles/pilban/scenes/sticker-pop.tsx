import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { PilbanImage } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * sticker-pop — Pilban's dark gradient + center logo zoom + white-outlined cutout sticker
 * sliding up from the bottom (shot 18: Rockstar logo + CEO cutout with white border).
 *
 * props:
 *  - logoId?: string        optional center logo asset id
 *  - logoText?: string      fallback text badge if no logoId (e.g. "R★")
 *  - logoColor?: string     badge background color (default "#F5B800")
 *  - stickerId?: string     cutout character/person PNG with transparent bg
 *  - stickerLabel?: string  placeholder label
 *  - stickerAt?: number     seconds until sticker slides up from bottom (default 1.0)
 */
export const stickerPop: SceneDef = {
  captionHandling: "auto",
  captionMode: "stroke",
  defaultCaptionY: 250,
  Component: ({ f, p }) => {
    const logoId = p.logoId as string | undefined;
    const logoText = (p.logoText as string) ?? "★";
    const logoColor = (p.logoColor as string) ?? "#F5B800";
    const stickerId = p.stickerId as string | undefined;
    const stickerLabel = p.stickerLabel as string | undefined;
    const stickerFrame = Math.round(((p.stickerAt as number) ?? 1.0) * FPS);

    const logoP = tween(f, 0, 14, 0, 1, ease.back);
    const stickerP = tween(f, stickerFrame, stickerFrame + 14, 0, 1, ease.out);

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 28% 36%, #24407A 0%, #0E0D14 55%), radial-gradient(circle at 75% 42%, #7A2348 0%, #0E0D14 60%)",
        }}
      >
        {/* Center logo zooming in */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 860,
            width: 560,
            height: 560,
            transform: `translate(-50%, -50%) scale(${mix(0.25, 1, logoP)})`,
            opacity: Math.min(1, logoP * 1.4),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {logoId ? (
            <PilbanImage id={logoId} fit="contain" darkPlaceholder />
          ) : (
            <div
              style={{
                width: 480,
                height: 480,
                borderRadius: 84,
                background: logoColor,
                border: "14px solid #0E0D14",
                boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: T.fontSans,
                fontSize: 180,
                fontWeight: 700,
                color: "#0E0D14",
              }}
            >
              {logoText}
            </div>
          )}
        </div>

        {/* White-outlined sticker cutout sliding up from bottom */}
        {f >= stickerFrame && (
          <div
            style={{
              position: "absolute",
              left: 110,
              right: 110,
              bottom: -20,
              height: 980,
              transform: `translateY(${mix(920, 0, stickerP)}px)`,
              zIndex: 15,
            }}
          >
            <PilbanImage
              id={stickerId}
              label={stickerLabel ?? "استیکر با حاشیه سفید"}
              fit="contain"
              stickerOutline
              darkPlaceholder
            />
          </div>
        )}
      </div>
    );
  },
};
