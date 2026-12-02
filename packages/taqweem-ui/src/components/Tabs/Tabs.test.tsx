import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { Tabs } from './Tabs';

const noop = () => {};
const tabs = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'all', label: 'All' },
  { id: 'past', label: 'Past' },
];

describe('Tabs', () => {
  itFollowsTheConvention(
    'Tabs', Tabs, { tabs, value: 'upcoming', onChange: noop, 'aria-label': 'Events', children: 'panel' }, 'tq-tabs',
  );

  it('is a named tab list with one selected tab and its panel', () => {
    render(<Tabs tabs={tabs} value="all" onChange={noop} aria-label="Events"><p>All events</p></Tabs>);
    expect(screen.getByRole('tablist', { name: 'Events' })).toBeInTheDocument();
    const selected = screen.getByRole('tab', { name: 'All' });
    expect(selected).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Past' })).toHaveAttribute('aria-selected', 'false');
    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('All events');
    expect(selected).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', selected.id);
  });

  it('puts only the selected tab in the tab order', () => {
    render(<Tabs tabs={tabs} value="all" onChange={noop} aria-label="Events">x</Tabs>);
    expect(screen.getByRole('tab', { name: 'All' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Upcoming' })).toHaveAttribute('tabindex', '-1');
  });

  it('calls onChange when a tab is clicked', async () => {
    const onChange = vi.fn();
    render(<Tabs tabs={tabs} value="upcoming" onChange={onChange} aria-label="Events">x</Tabs>);
    await userEvent.click(screen.getByRole('tab', { name: 'Past' }));
    expect(onChange).toHaveBeenCalledWith('past');
  });

  it('moves and selects with the arrow keys, wrapping at the ends', async () => {
    const onChange = vi.fn();
    render(<Tabs tabs={tabs} value="upcoming" onChange={onChange} aria-label="Events">x</Tabs>);
    screen.getByRole('tab', { name: 'Upcoming' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith('all');
    expect(screen.getByRole('tab', { name: 'All' })).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(onChange).toHaveBeenLastCalledWith('past');
  });

  it('reverses the arrow keys in right-to-left', async () => {
    const onChange = vi.fn();
    render(
      <TaqweemProvider locale="ur" theme="light">
        <Tabs tabs={tabs} value="upcoming" onChange={onChange} aria-label="Events">x</Tabs>
      </TaqweemProvider>,
    );
    screen.getByRole('tab', { name: 'Upcoming' }).focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(onChange).toHaveBeenLastCalledWith('all');
  });

  it('gives two tab sets on one page different ids', () => {
    render(
      <>
        <Tabs tabs={tabs} value="all" onChange={noop} aria-label="One">a</Tabs>
        <Tabs tabs={tabs} value="all" onChange={noop} aria-label="Two">b</Tabs>
      </>,
    );
    const [a, b] = screen.getAllByRole('tabpanel');
    expect(a.id).not.toBe(b.id);
  });
});
