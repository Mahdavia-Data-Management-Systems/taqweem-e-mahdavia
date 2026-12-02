import { render } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { PatternBand } from './PatternBand';

const band = (c: HTMLElement) => c.querySelector('.tq-pattern-band')!;

describe('PatternBand', () => {
  itFollowsTheConvention('PatternBand', PatternBand, {}, 'tq-pattern-band');

  it('is decorative', () => {
    const { container } = render(<PatternBand />);
    expect(band(container)).toHaveAttribute('aria-hidden', 'true');
  });

  it('is a zigzag in the light theme and a scallop in the dark theme', () => {
    const light = render(<TaqweemProvider theme="light"><PatternBand /></TaqweemProvider>);
    expect(band(light.container)).toHaveClass('tq-pattern-band--zigzag');
    light.unmount();
    const dark = render(<TaqweemProvider theme="dark"><PatternBand /></TaqweemProvider>);
    expect(band(dark.container)).toHaveClass('tq-pattern-band--scallop');
  });

  it('lets variant override the theme', () => {
    const { container } = render(<TaqweemProvider theme="dark"><PatternBand variant="arch" /></TaqweemProvider>);
    expect(band(container)).toHaveClass('tq-pattern-band--arch');
  });

  it('uses the height, 22 by default, and marks its position', () => {
    const { container } = render(<><PatternBand /><PatternBand height={30} position="top" /></>);
    const [a, b] = container.querySelectorAll('.tq-pattern-band');
    expect(a).toHaveAttribute('height', '22');
    expect(a).toHaveClass('tq-pattern-band--bottom');
    expect(b).toHaveAttribute('height', '30');
    expect(b).toHaveClass('tq-pattern-band--top');
  });

  it('gives each band its own pattern id so two bands on a page do not clash', () => {
    const { container } = render(<><PatternBand /><PatternBand /></>);
    const ids = [...container.querySelectorAll('pattern')].map((p) => p.id);
    expect(ids).toHaveLength(2);
    expect(ids[0]).not.toBe(ids[1]);
  });
});
