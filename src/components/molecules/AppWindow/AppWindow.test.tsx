import { render } from '@testing-library/react';
import { AppWindow } from './AppWindow';

describe('AppWindow', () => {
  it('is a picture: nothing in it is read out', () => {
    const { container } = render(<AppWindow address="app.example.org">Screen</AppWindow>);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    expect(container).toHaveTextContent('app.example.org');
  });

  it('has only the first tab open', () => {
    const { container } = render(<AppWindow tabs={['One', 'Two', 'Three']}>Page</AppWindow>);
    const [first] = container.querySelectorAll('.set');
    const names = [...first!.querySelectorAll('.name')].map((name) => name.textContent);
    expect(names).toEqual(['One', 'Two', 'Three']);
    expect(first!.querySelectorAll('.open')).toHaveLength(1);
    expect(first!.querySelector('.open .name')).toHaveTextContent('One');
  });
});
