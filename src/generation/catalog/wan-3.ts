import { t2v, videoModel } from "./defaults";

const base = videoModel(
  "wan-3",
  "Wan 3.0",
  { start: 1, end: 1, reference: 10, video: 5, audio: 5 },
  {
    ...t2v("alibaba/wan-3.0/text-to-video"),
    reference: "alibaba/wan-3.0/reference-to-video",
  },
);

export const wan3 = {
  ...base,
  defaultRole: "reference" as const,
  settings: {
    ...base.settings,
    duration: { type: "range" as const, min: 2, max: 30, default: 5 },
  },
};
