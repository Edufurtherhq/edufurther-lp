import { render, screen } from '@testing-library/react';
import { mockIntersection } from '@/test/intersection';
import { InView } from './InView';

afterEach(() => vi.unstubAllGlobals());

const wrapper = () => screen.getByText('Hello').parentElement;

describe('InView', () => {
  it('claims nothing until it knows, so the content is never stuck hidden', () => {
    render(
      <InView>
        <p>Hello</p>
      </InView>,
    );
    expect(wrapper()).not.toHaveAttribute('data-inview');
  });

  it('loops pause again off screen; a reveal happens once', () => {
    const loop = mockIntersection();
    const { unmount } = render(
      <InView>
        <p>Hello</p>
      </InView>,
    );
    loop.show(true);
    expect(wrapper()).toHaveAttribute('data-inview', 'true');
    loop.show(false);
    expect(wrapper()).toHaveAttribute('data-inview', 'false');
    unmount();

    const reveal = mockIntersection();
    render(
      <InView once>
        <p>Hello</p>
      </InView>,
    );
    reveal.show(true);
    expect(reveal.disconnect).toHaveBeenCalled();
  });
});
