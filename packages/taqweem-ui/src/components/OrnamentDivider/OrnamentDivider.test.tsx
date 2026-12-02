import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { OrnamentDivider } from './OrnamentDivider';

describe('OrnamentDivider', () => {
  itFollowsTheConvention('OrnamentDivider', OrnamentDivider, {}, 'tq-ornament-divider');

  it('is a separator whose motif is hidden from screen readers', () => {
    const { container } = render(<OrnamentDivider />);
    expect(screen.getByRole('separator')).toHaveClass('tq-ornament-divider--star');
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('draws the diamond motif when asked', () => {
    render(<OrnamentDivider motif="diamond" />);
    expect(screen.getByRole('separator')).toHaveClass('tq-ornament-divider--diamond');
  });

  it('draws only a line when the motif is none', () => {
    const { container } = render(<OrnamentDivider motif="none" />);
    expect(container.querySelector('svg')).toBeNull();
  });
});
