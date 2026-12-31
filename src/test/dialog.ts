type Playing = { currentTime: number; playState?: string; effect?: { getTiming: () => object } };

/** Something that begins after `delay` ms, `currentTime` ms in. */
export const playing = (currentTime: number, delay: number, playState = 'running') => ({
  currentTime,
  playState,
  effect: { getTiming: () => ({ delay }) },
});

/** jsdom has neither modal dialogs nor animations. Says what plays on what. */
export function mockDialog(on: (element: Element) => Playing[] = () => []) {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  Element.prototype.getAnimations = function () {
    return on(this) as unknown as Animation[];
  };
}
