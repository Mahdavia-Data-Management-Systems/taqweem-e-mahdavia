import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { EventCard } from './EventCard';

const base = { title: 'Milad-un-Nabi', day: 12, month: 3 };

describe('EventCard', () => {
  itFollowsTheConvention('EventCard', EventCard, base, 'tq-event-card');

  it('is an article with the title as a level-3 heading', () => {
    render(<EventCard {...base} />);
    expect(screen.getByRole('article')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Milad-un-Nabi', level: 3 })).toBeInTheDocument();
  });

  it('shows the day in an arched badge', () => {
    const { container } = render(<EventCard {...base} />);
    expect(container.querySelector('.tq-date-badge__day')).toHaveTextContent('12');
  });

  it('labels the badge with monthLabel when given, and leaves it unlabelled otherwise', () => {
    const a = render(<EventCard {...base} monthLabel="Rabiʻ I" />);
    expect(a.container.querySelector('.tq-date-badge__label')).toHaveTextContent('Rabiʻ I');
    a.unmount();
    const b = render(<EventCard {...base} />);
    expect(b.container.querySelector('.tq-date-badge__label')).toBeNull();
  });

  it('gives screen readers the full date, which the badge alone does not carry', () => {
    const { container } = render(<EventCard {...base} />);
    expect(container.querySelector('.tq-visually-hidden')).toHaveTextContent('12 Rabiʻ al-Awwal');
  });

  it('writes that date in the active language and digits', () => {
    const { container } = render(
      <TaqweemProvider locale="ur" numerals="native" theme="light"><EventCard {...base} title="عید میلاد النبی" /></TaqweemProvider>,
    );
    expect(container.querySelector('.tq-visually-hidden')).toHaveTextContent('۱۲ ربیع الاوّل');
    expect(container.querySelector('.tq-date-badge__day')).toHaveTextContent('۱۲');
  });

  it('shows the description and meta when given', () => {
    const { container } = render(
      <EventCard {...base} description="Birth of the Prophet" meta={<span>Every year</span>} />,
    );
    expect(container.querySelector('.tq-event-card__description')).toHaveTextContent('Birth of the Prophet');
    expect(screen.getByText('Every year')).toBeInTheDocument();
  });

  it('shows no description element without a description', () => {
    const { container } = render(<EventCard {...base} />);
    expect(container.querySelector('.tq-event-card__description')).toBeNull();
  });

  it('applies the tone, gold by default', () => {
    const { container } = render(<><EventCard {...base} /><EventCard {...base} tone="rose" /></>);
    const [a, b] = container.querySelectorAll('.tq-event-card');
    expect(a).toHaveClass('tq-event-card--gold');
    expect(b).toHaveClass('tq-event-card--rose');
  });

  it('becomes a button when it has onClick', async () => {
    const onClick = vi.fn();
    render(<EventCard {...base} onClick={onClick} />);
    expect(screen.queryByRole('article')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: /Milad-un-Nabi/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
