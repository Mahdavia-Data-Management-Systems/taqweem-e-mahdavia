import { render, screen, within } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { EventList } from './EventList';

describe('EventList', () => {
  itFollowsTheConvention('EventList', EventList, { children: <p>one</p> }, 'tq-event-list');

  it('wraps each child in a list item', () => {
    render(<EventList><p>one</p><p>two</p><p>three</p></EventList>);
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(items[1]).toHaveTextContent('two');
  });

  it('shows a heading that names the list', () => {
    render(<EventList heading="This month"><p>one</p></EventList>);
    expect(screen.getByRole('heading', { name: 'This month', level: 3 })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'This month' })).toBeInTheDocument();
  });

  it('shows the empty content instead of a list when it has no children', () => {
    render(<EventList heading="This month" empty={<p>No events</p>} />);
    expect(screen.getByText('No events')).toBeInTheDocument();
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByRole('heading', { name: 'This month' })).toBeInTheDocument();
  });

  it('treats false and null children as no children', () => {
    render(<EventList empty={<p>No events</p>}>{false}{null}</EventList>);
    expect(screen.getByText('No events')).toBeInTheDocument();
  });

  it('renders nothing in place of the list when empty and no empty content is given', () => {
    const { container } = render(<EventList />);
    expect(screen.queryByRole('list')).toBeNull();
    expect(container.firstElementChild).toHaveClass('tq-event-list');
  });
});
