import { StyleDef } from "../../core/styles";
import { Story } from "../../core/types";
import example from "./example.story.json";
import { PilbanReel } from "./Reel";

export const pilban: StyleDef = {
  id: "pilban",
  component: PilbanReel,
  example: example as Story,
};
