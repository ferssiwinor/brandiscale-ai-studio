import { t2v, videoModel } from "./defaults";

export const wan27 = {
  ...videoModel(
    "wan-2.7",
    "Wan 2.7",
    { start: 1, end: 1, reference: 10 },
    {
      ...t2v("wan/v2.7/text-to-video"),
      reference: "wan/v2.7/reference-to-video",
      referenceMaxDuration: 10,
    },
  ),
  defaultRole: "reference" as const,
};
