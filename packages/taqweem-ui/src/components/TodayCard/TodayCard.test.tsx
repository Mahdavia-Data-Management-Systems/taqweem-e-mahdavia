import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { TodayCard } from './TodayCard';

const base = { day: 9, month: 3, year: 1448, weekday: 3 as const };

describe('TodayCard', () => {
  itFollowsTheConvention('TodayCard', TodayCard, base, 'tq-today-card');

  it('shows the weekday name and the Hijri date', () => {
    const { container } = render(<TodayCard {...base} />);
    expect(container.querySelector('.tq-today-card__weekday')).toHaveTextContent('Wednesday');
    expect(container.querySelector('.tq-hijri-date__hijri')).toHaveTextContent('9 Rabiʻ al-Awwal 1448');
  });

  it('uses the active language', () => {
    const { container } = render(
      <TaqweemProvider locale="ur" numerals="native" theme="light"><TodayCard {...base} /></TaqweemProvider>,
    );
    expect(container.querySelector('.tq-today-card__weekday')).toHaveTextContent('بدھ');
    expect(container.querySelector('.tq-hijri-date__hijri')).toHaveTextContent('۹ ربیع الاوّل ۱۴۴۸');
  });

  it('shows the Gregorian date and era label when given', () => {
    const { container } = render(
      <TodayCard {...base} eraLabel="AH" gregorian={{ day: 22, month: 8, year: 2026 }} />,
    );
    expect(container.querySelector('.tq-hijri-date__hijri')).toHaveTextContent('1448 AH');
    expect(container.querySelector('.tq-hijri-date__gregorian')).toHaveTextContent('22 August 2026');
  });

  it('shows the moon phase with its label as the accessible name', () => {
    render(<TodayCard {...base} moonPhase="waxing-gibbous" moonLabel="Waxing gibbous" />);
    expect(screen.getByRole('img', { name: 'Waxing gibbous' })).toBeInTheDocument();
  });

  it('shows no moon without a moon phase', () => {
    const { container } = render(<TodayCard {...base} />);
    expect(container.querySelector('.tq-moon-phase')).toBeNull();
  });

  it('puts children under a divider, and shows no divider without children', () => {
    const withChildren = render(<TodayCard {...base}><p>Two events today</p></TodayCard>);
    expect(screen.getByText('Two events today')).toBeInTheDocument();
    expect(withChildren.container.querySelector('.tq-ornament-divider')).not.toBeNull();
    withChildren.unmount();
    const without = render(<TodayCard {...base} />);
    expect(without.container.querySelector('.tq-ornament-divider')).toBeNull();
  });
});
