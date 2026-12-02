import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { BottomNav, type BottomNavItem } from './BottomNav';

const noop = () => {};
const items: BottomNavItem[] = [
  { id: 'month', label: 'Month', icon: 'calendar' },
  { id: 'events', label: 'Events', icon: 'list' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

describe('BottomNav', () => {
  itFollowsTheConvention(
    'BottomNav', BottomNav, { items, value: 'month', onChange: noop, 'aria-label': 'Main' }, 'tq-bottom-nav',
  );

  it('is a named navigation landmark with a button per item', () => {
    render(<BottomNav items={items} value="month" onChange={noop} aria-label="Main" />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getAllByRole('button').map((b) => b.textContent)).toEqual(['Month', 'Events', 'Settings']);
  });

  it('marks the active item as the current page, and only that one', () => {
    render(<BottomNav items={items} value="events" onChange={noop} aria-label="Main" />);
    expect(screen.getByRole('button', { name: 'Events' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Month' })).not.toHaveAttribute('aria-current');
  });

  it('calls onChange with the item id', async () => {
    const onChange = vi.fn();
    render(<BottomNav items={items} value="month" onChange={onChange} aria-label="Main" />);
    await userEvent.click(screen.getByRole('button', { name: 'Settings' }));
    expect(onChange).toHaveBeenCalledWith('settings');
  });

  it('keeps icons decorative so each item is named by its label alone', () => {
    render(<BottomNav items={items} value="month" onChange={noop} aria-label="Main" />);
    expect(screen.getByRole('button', { name: 'Month' }).querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders with no items', () => {
    render(<BottomNav items={[]} value="" onChange={noop} aria-label="Main" />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});
