import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import type { CalendarEvent } from 'taqweem-core';
import { DayCell } from './DayCell';

const events = (n: number): CalendarEvent[] =>
  Array.from({ length: n }, (_, i) => ({ id: `e${i}`, title: `Event ${i + 1}` }));

describe('DayCell', () => {
  itFollowsTheConvention('DayCell', DayCell, { day: 12 }, 'tq-day-cell');

  it('is a grid cell holding a button that shows the day', () => {
    render(<DayCell day={12} />);
    const cell = screen.getByRole('gridcell');
    expect(within(cell).getByRole('button')).toHaveTextContent('12');
  });

  it('calls onSelect with the day when pressed', async () => {
    const onSelect = vi.fn();
    render(<DayCell day={17} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onSelect).toHaveBeenCalledWith(17);
  });

  it('marks today for assistive technology and styling', () => {
    render(<DayCell day={9} isToday />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-current', 'date');
    expect(screen.getByRole('gridcell')).toHaveClass('tq-day-cell--today');
  });

  it('marks the selected day', () => {
    render(<DayCell day={9} isSelected />);
    expect(screen.getByRole('gridcell')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('gridcell')).toHaveClass('tq-day-cell--selected');
  });

  it('marks Fridays', () => {
    render(<DayCell day={4} isFriday />);
    expect(screen.getByRole('gridcell')).toHaveClass('tq-day-cell--friday');
  });

  it('disables a day outside the month', async () => {
    const onSelect = vi.fn();
    render(<DayCell day={30} isOutside onSelect={onSelect} />);
    expect(screen.getByRole('button')).toBeDisabled();
    await userEvent.click(screen.getByRole('button'));
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('shows the Gregorian day when given', () => {
    const { container } = render(<DayCell day={12} gregorianDay={25} />);
    expect(container.querySelector('.tq-day-cell__gregorian')).toHaveTextContent('25');
  });

  it('shows no Gregorian element when none is given', () => {
    const { container } = render(<DayCell day={12} />);
    expect(container.querySelector('.tq-day-cell__gregorian')).toBeNull();
  });

  it('passes tabIndex and aria-label to the button', () => {
    render(<DayCell day={12} tabIndex={-1} aria-label="12 Rabiʻ al-Awwal, Milad-un-Nabi" />);
    const button = screen.getByRole('button', { name: '12 Rabiʻ al-Awwal, Milad-un-Nabi' });
    expect(button).toHaveAttribute('tabindex', '-1');
  });

  it('prints Urdu digits when numerals are native', () => {
    render(
      <TaqweemProvider locale="ur" numerals="native" theme="light">
        <DayCell day={12} gregorianDay={25} />
      </TaqweemProvider>,
    );
    expect(screen.getByRole('button')).toHaveTextContent('۱۲');
    expect(screen.getByRole('button')).toHaveTextContent('۲۵');
  });

  it('prints Devanagari digits for Hindi when numerals are native', () => {
    render(
      <TaqweemProvider locale="hi" numerals="native" theme="light"><DayCell day={12} /></TaqweemProvider>,
    );
    expect(screen.getByRole('button')).toHaveTextContent('१२');
  });

  describe('events, compact', () => {
    it('shows one mark per event up to three', () => {
      const { container } = render(<DayCell day={12} events={events(2)} />);
      expect(container.querySelectorAll('.tq-event-marker')).toHaveLength(2);
      expect(container.querySelector('.tq-day-cell__more')).toBeNull();
    });

    it('shows at most three marks and a count of the rest', () => {
      const { container } = render(<DayCell day={12} events={events(5)} />);
      expect(container.querySelectorAll('.tq-event-marker')).toHaveLength(3);
      expect(container.querySelector('.tq-day-cell__more')).toHaveTextContent('+2');
    });

    it('prints the count in Urdu digits when numerals are native', () => {
      const { container } = render(
        <TaqweemProvider locale="ur" numerals="native" theme="light">
          <DayCell day={12} events={events(5)} />
        </TaqweemProvider>,
      );
      expect(container.querySelector('.tq-day-cell__more')).toHaveTextContent('+۲');
    });

    it('uses each event tone for its mark', () => {
      const { container } = render(
        <DayCell day={12} events={[{ id: 'a', title: 'A', tone: 'teal' }, { id: 'b', title: 'B' }]} />,
      );
      const marks = container.querySelectorAll('.tq-event-marker');
      expect(marks[0]).toHaveClass('tq-event-marker--teal');
      expect(marks[1]).toHaveClass('tq-event-marker--terracotta');
    });

    it('makes event titles available to screen readers', () => {
      render(<DayCell day={12} events={events(2)} />);
      expect(screen.getByRole('button')).toHaveTextContent('Event 1, Event 2');
    });
  });

  describe('events, comfortable', () => {
    it('shows the first event title and a count of the rest', () => {
      const { container } = render(<DayCell day={12} density="comfortable" events={events(5)} />);
      expect(container.querySelector('.tq-day-cell__title')).toHaveTextContent('Event 1');
      expect(container.querySelector('.tq-day-cell__more')).toHaveTextContent('+4');
      expect(screen.getByRole('gridcell')).toHaveClass('tq-day-cell--comfortable');
    });

    it('shows no count for a single event', () => {
      const { container } = render(<DayCell day={12} density="comfortable" events={events(1)} />);
      expect(container.querySelector('.tq-day-cell__more')).toBeNull();
    });
  });

  it('shows no marks for a day with an empty event list', () => {
    const { container } = render(<DayCell day={12} events={[]} />);
    expect(container.querySelectorAll('.tq-event-marker')).toHaveLength(0);
  });
});
