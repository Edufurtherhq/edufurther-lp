/** The point of a photo to keep in view when it is cropped, 0 to 1 from the top left. */
export type Focus = { x: number; y: number };

/** The photo of someone quoted whose profile is not public. */
export type QuotePhoto = { photo: string; focus: Focus };
