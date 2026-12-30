import { render, screen } from '@testing-library/react';
import { SmartLink } from './SmartLink';

it('opens an outside address in a new tab, and says so', () => {
  render(<SmartLink href="https://x.com/EduFurther">X</SmartLink>);
  const link = screen.getByRole('link', { name: 'X (opens in a new tab)' });
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener');
});

it.each(['/mentees', '#faq', 'https://app.edufurther.org/login', 'mailto:a@b.example'])(
  'keeps %s in this tab',
  (href) => {
    render(<SmartLink href={href}>Go</SmartLink>);
    expect(screen.getByRole('link', { name: 'Go' })).not.toHaveAttribute('target');
  },
);
