import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { PatternSurface } from './PatternSurface';

describe('PatternSurface', () => {
  itFollowsTheConvention('PatternSurface', PatternSurface, { children: 'x' }, 'tq-pattern-surface');

  it('shows its children', () => {
    render(<PatternSurface><p>Content</p></PatternSurface>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('uses faint dots by default', () => {
    const { container } = render(<PatternSurface>a</PatternSurface>);
    expect(container.firstElementChild).toHaveClass('tq-pattern-surface--dots', 'tq-pattern-surface--faint');
  });

  it('applies the chosen pattern and intensity', () => {
    const { container } = render(<PatternSurface pattern="girih" intensity="soft">a</PatternSurface>);
    expect(container.firstElementChild).toHaveClass('tq-pattern-surface--girih', 'tq-pattern-surface--soft');
  });
});
