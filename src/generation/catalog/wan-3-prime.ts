import { t2v, videoModel } from "./defaults";

export const wan3Prime = {
  ...videoModel(
    "wan-3-prime",
    "Wan 3.0 Prime",
    { start: 1, end: 1, reference: 10, video: 5, audio: 5 },
    {
      ...t2v("alibaba/wan-3.0-prime/text-to-video"),
      reference: "alibaba/wan-3.0-prime/reference-to-video",
    },
  ),
  defaultRole: "reference" as const,
};
