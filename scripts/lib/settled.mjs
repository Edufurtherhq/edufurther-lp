/**
 * Waits out every animation that ends, so a check reads what people are left looking at
 * and not a frame of something fading in. One that is paused would never finish.
 */
export async function settled(page) {
  await page.evaluate(() =>
    Promise.allSettled(
      document
        .getAnimations()
        .filter(
          (a) => a.playState !== 'paused' && a.effect?.getComputedTiming().endTime !== Infinity,
        )
        .map((a) => a.finished),
    ),
  );
}
