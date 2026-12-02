import { render } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  itFollowsTheConvention('Skeleton', Skeleton, {}, 'tq-skeleton');

  it('is hidden from screen readers and a text line by default', () => {
    const { container } = render(<Skeleton />);
    const el = container.firstElementChild!;
    expect(el).toHaveAttribute('aria-hidden', 'true');
    expect(el).toHaveClass('tq-skeleton--text');
  });

  it.each(['text', 'block', 'circle'] as const)('applies the %s variant', (variant) => {
    const { container } = render(<Skeleton variant={variant} />);
    expect(container.firstElementChild).toHaveClass(`tq-skeleton--${variant}`);
  });

  it('uses the width and height given', () => {
    const { container } = render(<Skeleton variant="block" width="120px" height="48px" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.inlineSize).toBe('120px');
    expect(el.style.blockSize).toBe('48px');
  });
});
