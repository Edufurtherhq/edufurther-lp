import { render, screen } from '@testing-library/react';
import { AnimatedText } from './AnimatedText';

describe('AnimatedText', () => {
  it.each(['word', 'char'] as const)('says the sentence once, whole (%s)', (by) => {
    render(
      <h1>
        <AnimatedText text="One good conversation" by={by} caret />
      </h1>,
    );
    expect(screen.getByRole('heading', { name: 'One good conversation' })).toBeInTheDocument();
  });

  it('types letters in order across words', () => {
    const { container } = render(<AnimatedText text="ab c" by="char" step={1} />);
    const delays = [...container.querySelectorAll<HTMLElement>('.motion-char')].map((el) =>
      el.style.getPropertyValue('--motion-delay'),
    );
    expect(delays).toEqual(['0.000s', '1.000s', '3.000s']);
  });
});
