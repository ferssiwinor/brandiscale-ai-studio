import type { ModelEntry } from "./types";
import { videoModel } from "./defaults";

export const klingO3 = videoModel("kling-o3", "Kling O3", { start: 1, end: 1 }, {
  firstLast: "kling-video/o3/first-last-frame",
});

const klingO3ReferenceBase = videoModel(
  "kling-o3-reference",
  "Kling O3 Image Reference",
  { reference: 7 },
  { reference: "kling-video/o3/image-reference" },
);

export const klingO3Reference: ModelEntry = {
  ...klingO3ReferenceBase,
  settings: {
    aspectRatio: { type: "enum", values: ["16:9", "9:16", "1:1"], default: "16:9" },
    duration: { type: "range", min: 3, max: 15, default: 5 },
    mode: { type: "enum", values: ["std", "pro", "4k"], default: "std" },
    sound: { type: "enum", values: ["on", "off"], default: "off" },
    shotType: { type: "enum", values: ["customize", "intelligent"], default: "customize" },
    multiShots: { type: "boolean", default: false },
  },
};
