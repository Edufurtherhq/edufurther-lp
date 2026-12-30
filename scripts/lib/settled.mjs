/**
 * Waits out every animation that ends, so a check reads what people are left looking at
 * and not a frame of something fading in. One that is paused, or that follows scrolling
 * instead of time, would never finish.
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
            a.effect?.getComputedTiming().endTime !== Infinity,
        )
        .map((a) => a.finished),
    ),
  );
}
