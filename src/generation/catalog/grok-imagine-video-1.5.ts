import { videoModel } from "./defaults";

export const grokImagineVideo15 = videoModel(
  "grok-imagine-video-1.5",
  "Grok Imagine Video 1.5",
  { start: 1, reference: 7, audio: 1 },
  {
    image: "xai/grok-imagine-video/v1.5/image-to-video",
    reference: "xai/grok-imagine-video/v1.5/reference-to-video",
  },
);
