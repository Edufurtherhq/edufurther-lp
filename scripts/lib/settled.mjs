/**
 * Waits out every animation that ends, so a check reads what people are left looking at
 * and not a frame of something fading in. One that is paused, that follows scrolling
 * instead of time, or that is inside something closed might never finish.
 */
export async function settled(page) {
  await page.evaluate(() =>
    Promise.allSettled(
      document
        .getAnimations()
        .filter(
          (a) =>
            a.timeline === document.timeline &&
            a.playState !== 'paused' &&
            a.effect?.target?.checkVisibility() !== false &&
            a.effect?.getComputedTiming().endTime !== Infinity,
        )
        .map((a) => a.finished),
    ),
  );
}
