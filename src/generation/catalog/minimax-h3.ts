import { t2v, videoModel } from "./defaults";

export const minimaxH3 = {
  ...videoModel(
    "minimax-h3",
    "MiniMax H3",
    { start: 1, end: 1, reference: 9, video: 3, audio: 3 },
    {
      ...t2v("minimax/h3/text-to-video"),
      reference: "minimax/h3/reference-to-video",
    },
  ),
  defaultRole: "reference" as const,
};
