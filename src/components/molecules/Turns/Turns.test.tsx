import { render } from '@testing-library/react';
import { Turns } from './Turns';

it('ends on as many of the first as are in view, so it can start again unseen', () => {
  const { container } = render(<Turns items={['a', 'b', 'c', 'd']} inView={3} />);
  expect(container).toHaveTextContent('abcdabc');
});
