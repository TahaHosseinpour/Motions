import React from "react";
import { PilbanImage, cameraTransform } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * media-card — News article or social media (X/Tweet) proof screenshot with gentle zoom
 * (shots 22 & 23).
 *
 * Works either with a real screenshot asset (`id`) OR builds a crisp stylized news/tweet card
 * right in code from `headline`, `source`, `body`, and optional `imageId`!
 *
 * props:
 *  - id?: string             full screenshot asset id (if provided, renders directly with zoom-in)
 *  - variant?: "news" | "tweet"   default "news"
 *  - source?: string         outlet name or @handle
 *  - headline?: string       article title or main post text
 *  - body?: string           supporting paragraph
 *  - imageId?: string        optional embedded photo inside the card
 */
export const mediaCard: SceneDef = {
  captionHandling: "auto",
  captionMode: "stroke",
  defaultCaptionY: 240,
  Component: ({ f, dur, p }) => {
    const id = p.id as string | undefined;
    const variant = (p.variant as "news" | "tweet") ?? "news";
    const source = (p.source as string) ?? (variant === "tweet" ? "@CavemanNews" : "DAILY STONE NEWS");
    const headline = (p.headline as string) ?? "تیتر خبر یا پست شبکه اجتماعی";
    const body = p.body as string | undefined;
    const imageId = p.imageId as string | undefined;

    if (id) {
      return (
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            background: variant === "tweet" ? "#000000" : T.white,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              height: variant === "tweet" ? "72%" : "100%",
              transform: cameraTransform(f, dur, "zoom-in", 0.05),
            }}
          >
            <PilbanImage id={id} fit={variant === "tweet" ? "contain" : "cover"} darkPlaceholder={variant === "tweet"} />
          </div>
        </div>
      );
    }

    const isTweet = variant === "tweet";
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: isTweet ? "#000000" : "#F4F2EE",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "360px 64px 160px",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "100%",
            background: isTweet ? "#111318" : "#FFFFFF",
            color: isTweet ? "#F5F7FA" : "#141414",
            borderRadius: 28,
            border: isTweet ? "2px solid rgba(255,255,255,0.14)" : "2px solid rgba(0,0,0,0.08)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.22)",
            padding: 44,
            boxSizing: "border-box",
            transform: cameraTransform(f, dur, "zoom-in", 0.045),
            direction: "rtl",
          }}
        >
          <div
            style={{
              fontFamily: T.font,
              fontSize: 36 * T.fontSizeScale,
              fontWeight: T.fontWeight,
              color: isTweet ? "#60A5FA" : T.accent,
              marginBottom: 18,
            }}
          >
            {source}
          </div>
          <div
            style={{
              fontFamily: T.font,
              fontSize: 56 * T.fontSizeScale,
              fontWeight: T.fontWeight,
              lineHeight: 1.4,
              marginBottom: body || imageId ? 24 : 0,
            }}
          >
            {headline}
          </div>
          {body && (
            <div
              style={{
                fontFamily: T.font,
                fontSize: 40 * T.fontSizeScale,
                fontWeight: T.fontWeight,
                lineHeight: 1.6,
                opacity: 0.85,
                marginBottom: imageId ? 28 : 0,
              }}
            >
              {body}
            </div>
          )}
          {imageId && (
            <div style={{ width: "100%", height: 460, borderRadius: 20, overflow: "hidden" }}>
              <PilbanImage id={imageId} fit="cover" darkPlaceholder={isTweet} />
            </div>
          )}
        </div>
      </div>
    );
  },
};
