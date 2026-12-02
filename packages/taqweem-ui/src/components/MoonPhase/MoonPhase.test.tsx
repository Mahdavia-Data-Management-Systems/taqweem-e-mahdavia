import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { MOON_PHASES, MoonPhase } from './MoonPhase';

describe('MoonPhase', () => {
  itFollowsTheConvention('MoonPhase', MoonPhase, { phase: 'full' }, 'tq-moon-phase');

  it('is decorative without a label', () => {
    const { container } = render(<MoonPhase phase="new" />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is a named image with a label', () => {
    render(<MoonPhase phase="waxing-crescent" label="Waxing crescent" />);
    expect(screen.getByRole('img', { name: 'Waxing crescent' })).toBeInTheDocument();
  });

  it('knows the eight phases in order', () => {
    expect(MOON_PHASES).toEqual([
      'new', 'waxing-crescent', 'first-quarter', 'waxing-gibbous',
      'full', 'waning-gibbous', 'last-quarter', 'waning-crescent',
    ]);
  });

  it('marks the phase and draws a lit part for every phase except new', () => {
    for (const phase of MOON_PHASES) {
      const { container, unmount } = render(<MoonPhase phase={phase} />);
      const svg = container.querySelector('svg')!;
      expect(svg).toHaveClass(`tq-moon-phase--${phase}`);
      expect(svg.querySelectorAll('.tq-moon-phase__lit')).toHaveLength(phase === 'new' ? 0 : 1);
      unmount();
    }
  });

  it('uses the size, 20 by default', () => {
    const { container } = render(<><MoonPhase phase="full" /><MoonPhase phase="full" size={40} /></>);
    const [a, b] = container.querySelectorAll('svg');
    expect(a).toHaveAttribute('width', '20');
    expect(b).toHaveAttribute('width', '40');
  });
});
