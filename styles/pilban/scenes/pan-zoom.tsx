import React from "react";
import { ease, mix } from "../../../core/anim";
import { PilbanImage } from "../kit";
import { SceneDef, T } from "../theme";

/**
 * pan-zoom — Large map, diagram, or panoramic visual with smooth camera pan & zoom
 * (shot 09: GTA map zooming & panning across the island).
 *
 * props:
 *  - id?: string       map or big visual asset id
 *  - label?: string    placeholder label
 *  - fromScale?: number (default 1.05)
 *  - toScale?: number   (default 1.32)
 *  - fromX?: number     px offset at start (default 0)
 *  - toX?: number       px offset at end (default -40)
 *  - fromY?: number     px offset at start (default 40)
 *  - toY?: number       px offset at end (default -60)
 */
export const panZoom: SceneDef = {
  captionHandling: "auto",
  captionMode: "stroke",
  defaultCaptionY: 250,
  Component: ({ f, dur, p }) => {
    const id = p.id as string | undefined;
    const label = p.label as string | undefined;
    const t = ease.inOut(Math.max(0, Math.min(1, dur > 1 ? f / (dur - 1) : 0)));
    const scale = mix((p.fromScale as number) ?? 1.05, (p.toScale as number) ?? 1.32, t);
    const x = mix((p.fromX as number) ?? 0, (p.toX as number) ?? -40, t);
    const y = mix((p.fromY as number) ?? 40, (p.toY as number) ?? -60, t);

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
            transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(4)})`,
            transformOrigin: "center center",
          }}
        >
          <PilbanImage id={id} label={label ?? "نقشه / تصویر گسترده"} fit="cover" darkPlaceholder />
        </div>
      </div>
    );
  },
};
