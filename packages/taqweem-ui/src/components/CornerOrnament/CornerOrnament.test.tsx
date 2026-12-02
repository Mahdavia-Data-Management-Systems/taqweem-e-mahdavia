import { render } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { CornerOrnament } from './CornerOrnament';

describe('CornerOrnament', () => {
  itFollowsTheConvention('CornerOrnament', CornerOrnament, { corner: 'start-start' }, 'tq-corner-ornament');

  it('is decorative', () => {
    const { container } = render(<CornerOrnament corner="end-end" />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it.each(['start-start', 'start-end', 'end-start', 'end-end'] as const)('marks the %s corner', (corner) => {
    const { container } = render(<CornerOrnament corner={corner} />);
    expect(container.querySelector('svg')).toHaveClass(`tq-corner-ornament--${corner}`);
  });

  it('uses the size, 28 by default', () => {
    const { container } = render(
      <><CornerOrnament corner="start-start" /><CornerOrnament corner="start-start" size={40} /></>,
    );
    const [a, b] = container.querySelectorAll('svg');
    expect(a).toHaveAttribute('width', '28');
    expect(b).toHaveAttribute('width', '40');
  });
});
