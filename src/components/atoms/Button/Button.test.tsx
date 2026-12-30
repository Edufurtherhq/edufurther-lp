import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  it('is a link when it goes somewhere, a button when it does something', () => {
    render(
      <>
        <Button href="/mentors">Mentors</Button>
        <Button href="https://app.edufurther.org/signup">Sign up</Button>
        <Button>Send</Button>
      </>,
    );
    expect(screen.getByRole('link', { name: 'Mentors' })).toHaveAttribute('href', '/mentors');
    expect(screen.getByRole('link', { name: 'Sign up' })).toHaveAttribute(
      'href',
      'https://app.edufurther.org/signup',
    );
    expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute('type', 'button');
  });

  it('while busy: keeps focus and its name, and does not act or submit again', async () => {
    const onClick = vi.fn();
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit" busy onClick={onClick}>
          Send
        </Button>
      </form>,
    );
    const button = screen.getByRole('button', { name: 'Send' });
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(button).toHaveFocus();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });
});
