import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { ArchFrame } from './ArchFrame';

describe('ArchFrame', () => {
  itFollowsTheConvention('ArchFrame', ArchFrame, { children: 'x' }, 'tq-arch-frame');

  it('shows its children inside a decorative arch', () => {
    const { container } = render(<ArchFrame><p>Inside</p></ArchFrame>);
    expect(screen.getByText('Inside')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is pointed by default and ogee when asked', () => {
    const { container } = render(<><ArchFrame>a</ArchFrame><ArchFrame variant="ogee">b</ArchFrame></>);
    const [a, b] = container.querySelectorAll('.tq-arch-frame');
    expect(a).toHaveClass('tq-arch-frame--pointed');
    expect(b).toHaveClass('tq-arch-frame--ogee');
  });
});
