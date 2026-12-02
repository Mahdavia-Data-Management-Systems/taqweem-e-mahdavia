import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { Card } from './Card';

describe('Card', () => {
  itFollowsTheConvention('Card', Card, { children: 'x' }, 'tq-card');

  it('shows its children in a div with medium padding and no ornament by default', () => {
    const { container } = render(<Card><p>Inside</p></Card>);
    const root = container.firstElementChild!;
    expect(screen.getByText('Inside')).toBeInTheDocument();
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('tq-card--pad-md');
    expect(container.querySelector('.tq-corner-ornament')).toBeNull();
  });

  it('renders the chosen element', () => {
    const { container } = render(<Card as="section">x</Card>);
    expect(container.firstElementChild!.tagName).toBe('SECTION');
  });

  it('applies the padding size', () => {
    const { container } = render(<Card padding="lg">x</Card>);
    expect(container.firstElementChild).toHaveClass('tq-card--pad-lg');
  });

  it('draws a decorative ornament in each of the four corners when asked', () => {
    const { container } = render(<Card ornament="corners">x</Card>);
    const corners = [...container.querySelectorAll('.tq-corner-ornament')];
    expect(corners).toHaveLength(4);
    for (const corner of ['start-start', 'start-end', 'end-start', 'end-end']) {
      expect(container.querySelector(`.tq-corner-ornament--${corner}`)).not.toBeNull();
    }
  });
});
