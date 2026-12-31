/**
 * Waits out every animation that ends, so a check reads what people are left looking at
 * and not a frame of something fading in. One that is paused, that follows scrolling
 * instead of time, or that is inside something closed might never finish.
 *
 * Then takes every fade that is left to its end: one stopped halfway because it was scrolled
 * out of view, or one that began because another ended, such as the next step of a demo.
 */
export async function settled(page) {
  await page.evaluate(async () => {
    const ending = () =>
      document
        .getAnimations()
        .filter(
          (a) =>
            a.timeline === document.timeline &&
            a.effect?.target?.checkVisibility() !== false &&
            a.effect?.getComputedTiming().endTime !== Infinity,
        );
    const fades = (a) => a.effect.getKeyframes().some((frame) => 'opacity' in frame);

    await Promise.allSettled(
      ending()
        .filter((a) => a.playState !== 'paused')
        .map((a) => a.finished),
    );
    // Still for 150ms, not one frame: a demo turns its page a moment after its timer ends.
    for (let pass = 0, still = 0; pass < 30 && still < 3; pass += 1) {
      const left = ending().filter((a) => a.playState !== 'finished' && fades(a));
      left.forEach((a) => a.finish());
      still = left.length ? 0 : still + 1;
      await new Promise((done) => setTimeout(done, 50));
    }
  });
}
