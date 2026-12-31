import { render, screen } from '@testing-library/react';
import { LETTER_STEP } from '@/lib/motion/delay';
import { AnimatedText } from './AnimatedText';

it('says the sentence once, whole', () => {
  render(
    <h1>
      <AnimatedText text="One good conversation" />
    </h1>,
  );
  expect(screen.getByRole('heading', { name: 'One good conversation' })).toBeInTheDocument();
});

it('brings the words in one after another', () => {
  const { container } = render(<AnimatedText text="ab c" delay={1} />);
  const [first, second] = [...container.querySelectorAll<HTMLElement>('.motion-word')].map((el) =>
    parseFloat(el.style.getPropertyValue('--motion-delay')),
  );
  expect(first).toBe(1);
  expect(second).toBeGreaterThan(1);
});

it('types letter by letter, spaces counted, after what the line says before it', () => {
  const starts = (before?: string) =>
    [
      ...render(
        <AnimatedText text="ab c" motion="type" before={before} />,
      ).container.querySelectorAll<HTMLElement>('.motion-letter'),
    ].map((el) =>
      Math.round(parseFloat(el.style.getPropertyValue('--motion-delay')) / LETTER_STEP),
    );
  expect(starts()).toEqual([0, 1, 3]);
  expect(starts('one')).toEqual([4, 5, 7]);
});

it('lights each word in its own place in the scroll', () => {
  const { container } = render(<AnimatedText text="ab c" motion="lit" before="one two" />);
  const from = [...container.querySelectorAll<HTMLElement>('.motion-lit')].map((el) =>
    el.style.getPropertyValue('--lit-from'),
  );
  expect(from).toEqual(['10.6%', '11.9%']);
});
