import { t2v, videoModel } from "./defaults";

export const happyHorse1 = {
  ...videoModel(
    "happy-horse-1",
    "Happy Horse 1.0",
    { start: 1, reference: 10 },
    {
      ...t2v("alibaba/happy-horse/text-to-video"),
      reference: "alibaba/happy-horse/reference-to-video",
    },
  ),
  defaultRole: "reference" as const,
};
