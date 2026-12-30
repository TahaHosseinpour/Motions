import React from "react";
import { AssetBaseContext, AssetsContext } from "../../core/AssetImage";
import { Story, formatOf, locateBeat, locatePage, normalizeStory } from "../../core/types";
import { PilbanCaption } from "./kit";
import { SCENES } from "./scenes";
import { H, T, W, applyStory } from "./theme";

/**
 * Renders a single frame of a `pilban` story.
 * - Portrait (default, 1080×1920): native full-bleed canvas.
 * - Landscape (1920×1080): centered 9:16 stage with blurred/tinted ambient sidebars so
 *   any Pilban story works cleanly in 16:9 too.
 */
export const Frame: React.FC<{ story: Story; frame: number; assetBaseUrl?: string }> = ({
  story: raw,
  frame,
  assetBaseUrl,
}) => {
  const story = normalizeStory(raw);
  applyStory(story);

  const fmt = formatOf(story);
  const { index, local, dur } = locateBeat(story, frame);
  const beat = story.beats[index];
  const scene = SCENES[beat.scene];
  if (!scene) {
    throw new Error(`pilban: unknown scene "${beat.scene}". Available: ${Object.keys(SCENES).join(", ")}`);
  }

  const page = locatePage(beat, local, dur);
  const capText = page?.page.text;
  const capPos = page?.page.pos ?? beat.captionPos ?? "top";
  const capF = page ? page.local : local;
  const capDur = page ? page.dur : dur;

  const autoCaptionY =
    capPos === "bottom" ? 1560 : (scene.defaultCaptionY ?? 250);

  const stage = (
    <div
      style={{
        position: "relative",
        width: W,
        height: H,
        overflow: "hidden",
        background: T.white,
      }}
    >
      <scene.Component
        f={local}
        dur={dur}
        p={beat.props ?? {}}
        caption={capText}
        captionPos={capPos}
        capF={capF}
        capDur={capDur}
      />

      {scene.captionHandling !== "custom" && capText && (
        <PilbanCaption
          text={capText}
          f={capF}
          dur={capDur}
          y={autoCaptionY}
          mode={scene.captionMode ?? "dark-on-light"}
        />
      )}
    </div>
  );

  return (
    <AssetsContext.Provider value={story.availableAssets ?? []}>
      <AssetBaseContext.Provider value={assetBaseUrl}>
        {fmt === "portrait" ? (
          stage
        ) : (
          <div
            style={{
              width: 1920,
              height: 1080,
              background: T.dark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: W,
                height: H,
                transform: `scale(${1080 / H})`,
                transformOrigin: "center center",
                boxShadow: "0 24px 80px rgba(0,0,0,0.65)",
              }}
            >
              {stage}
            </div>
          </div>
        )}
      </AssetBaseContext.Provider>
    </AssetsContext.Provider>
  );
};
