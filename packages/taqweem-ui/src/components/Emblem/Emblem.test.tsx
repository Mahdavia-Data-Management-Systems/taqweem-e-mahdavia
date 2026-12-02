import { render } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { Emblem } from './Emblem';

const emblem = (c: HTMLElement) => c.querySelector('.tq-emblem')!;

describe('Emblem', () => {
  itFollowsTheConvention('Emblem', Emblem, {}, 'tq-emblem');

  it('is decorative', () => {
    const { container } = render(<Emblem />);
    expect(emblem(container)).toHaveAttribute('aria-hidden', 'true');
  });

  it('is a star in the light theme', () => {
    const { container } = render(<TaqweemProvider theme="light"><Emblem /></TaqweemProvider>);
    expect(emblem(container)).toHaveClass('tq-emblem--star');
  });

  it('is a crescent in the dark theme', () => {
    const { container } = render(<TaqweemProvider theme="dark"><Emblem /></TaqweemProvider>);
    expect(emblem(container)).toHaveClass('tq-emblem--crescent');
  });

  it('lets variant override the theme', () => {
    const { container } = render(<TaqweemProvider theme="dark"><Emblem variant="star" /></TaqweemProvider>);
    expect(emblem(container)).toHaveClass('tq-emblem--star');
    expect(emblem(container)).not.toHaveClass('tq-emblem--crescent');
  });

  it('uses the size, 36 by default', () => {
    const { container } = render(<Emblem />);
    expect(emblem(container)).toHaveAttribute('width', '36');
  });
});
