import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  itFollowsTheConvention('EmptyState', EmptyState, { title: 'No events' }, 'tq-empty-state');

  it('shows the title as a heading under a decorative emblem', () => {
    const { container } = render(<EmptyState title="No events this month" />);
    expect(screen.getByRole('heading', { name: 'No events this month' })).toBeInTheDocument();
    expect(container.querySelector('.tq-emblem')).toHaveAttribute('aria-hidden', 'true');
  });

  it('can drop the emblem', () => {
    const { container } = render(<EmptyState title="No events" emblem={false} />);
    expect(container.querySelector('.tq-emblem')).toBeNull();
  });

  it('shows the description and action when given, and neither otherwise', () => {
    const full = render(
      <EmptyState title="No events" description="Try another month." action={<button type="button">Next month</button>} />,
    );
    expect(screen.getByText('Try another month.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next month' })).toBeInTheDocument();
    full.unmount();
    const { container } = render(<EmptyState title="No events" />);
    expect(container.querySelector('.tq-empty-state__description')).toBeNull();
    expect(container.querySelector('.tq-empty-state__action')).toBeNull();
  });
});
