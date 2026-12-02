import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { ICON_NAMES, Icon } from './Icon';

describe('Icon', () => {
  itFollowsTheConvention('Icon', Icon, { name: 'calendar' }, 'tq-icon');

  it('is hidden from screen readers when it has no label', () => {
    const { container } = render(<Icon name="bell" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).not.toHaveAttribute('role');
  });

  it('is an image with a name when it has a label', () => {
    render(<Icon name="bell" label="Reminders" />);
    expect(screen.getByRole('img', { name: 'Reminders' })).toBeInTheDocument();
  });

  it('uses the size for width and height, 20 by default', () => {
    const { container } = render(<><Icon name="sun" /><Icon name="moon" size={32} /></>);
    const [a, b] = container.querySelectorAll('svg');
    expect(a).toHaveAttribute('width', '20');
    expect(b).toHaveAttribute('height', '32');
  });

  it('draws something for every icon name', () => {
    expect(ICON_NAMES).toEqual([
      'calendar', 'bell', 'search', 'globe', 'chevron-start', 'chevron-end', 'chevron-down',
      'close', 'sun', 'moon', 'check', 'plus', 'list', 'settings',
    ]);
    for (const name of ICON_NAMES) {
      const { container, unmount } = render(<Icon name={name} />);
      expect(container.querySelector('svg')!.childElementCount).toBeGreaterThan(0);
      unmount();
    }
  });

  it('flips the directional chevrons in right-to-left, and only those', () => {
    const { container } = render(
      <TaqweemProvider locale="ur" theme="light">
        <Icon name="chevron-start" /><Icon name="chevron-end" /><Icon name="chevron-down" /><Icon name="bell" />
      </TaqweemProvider>,
    );
    const svgs = container.querySelectorAll('svg');
    expect(svgs[0]).toHaveClass('tq-icon--flip');
    expect(svgs[1]).toHaveClass('tq-icon--flip');
    expect(svgs[2]).not.toHaveClass('tq-icon--flip');
    expect(svgs[3]).not.toHaveClass('tq-icon--flip');
  });

  it('does not flip chevrons in left-to-right', () => {
    const { container } = render(<Icon name="chevron-start" />);
    expect(container.querySelector('svg')).not.toHaveClass('tq-icon--flip');
  });
});
