import { SceneDef } from "../theme";
import { barChart } from "./bar-chart";
import { chapter } from "./chapter";
import { collage } from "./collage";
import { cover } from "./cover";
import { fullBleed } from "./full-bleed";
import { mediaCard } from "./media-card";
import { memoryBlend } from "./memory-blend";
import { outro } from "./outro";
import { panZoom } from "./pan-zoom";
import { priceCards } from "./price-cards";
import { splitTop } from "./split-top";
import { stickerPop } from "./sticker-pop";
import { threeStack } from "./three-stack";
import { whiteStage } from "./white-stage";

export const SCENES: Record<string, SceneDef> = {
  cover,
  "white-stage": whiteStage,
  "full-bleed": fullBleed,
  "split-top": splitTop,
  "memory-blend": memoryBlend,
  chapter,
  "pan-zoom": panZoom,
  "three-stack": threeStack,
  collage,
  "sticker-pop": stickerPop,
  "bar-chart": barChart,
  "media-card": mediaCard,
  "price-cards": priceCards,
  outro,
};
