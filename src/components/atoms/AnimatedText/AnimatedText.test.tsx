import { render, screen } from '@testing-library/react';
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
