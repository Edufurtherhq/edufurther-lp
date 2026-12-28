import { render, screen } from '@testing-library/react';
import { mockReducedMotion } from '@/test/intersection';
import { schools } from '@/test/people';
import { UniversityStrip } from './UniversityStrip';

afterEach(() => vi.unstubAllGlobals());

describe('UniversityStrip', () => {
  it('is a named section with every school in it', () => {
    mockReducedMotion(false);
    render(<UniversityStrip heading="Our mentors study and work at" schools={schools} />);
    const section = screen.getByRole('region', { name: 'Our mentors study and work at' });
    schools.forEach((school) => expect(section).toHaveTextContent(school));
  });

  it('is not there without schools', () => {
    const { container } = render(<UniversityStrip heading="Schools" schools={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
