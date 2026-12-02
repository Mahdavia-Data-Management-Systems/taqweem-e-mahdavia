import { render } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { StarRosette } from './StarRosette';

describe('StarRosette', () => {
  itFollowsTheConvention('StarRosette', StarRosette, {}, 'tq-star-rosette');

  it('is a decorative svg hidden from screen readers', () => {
    const { container } = render(<StarRosette />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
  });

  it('draws an eight-point star from two squares, one turned 45 degrees', () => {
    const { container } = render(<StarRosette />);
    const rects = container.querySelectorAll('rect');
    expect(rects).toHaveLength(2);
    expect(rects[1].getAttribute('transform')).toContain('rotate(45');
  });

  it('uses the size, 32 by default, and marks the filled variant', () => {
    const { container } = render(<><StarRosette /><StarRosette size={48} filled /></>);
    const [a, b] = container.querySelectorAll('svg');
    expect(a).toHaveAttribute('width', '32');
    expect(b).toHaveAttribute('width', '48');
    expect(b).toHaveClass('tq-star-rosette--filled');
  });
});
