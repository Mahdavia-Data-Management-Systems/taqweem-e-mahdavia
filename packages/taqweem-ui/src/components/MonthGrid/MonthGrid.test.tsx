import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import type { CalendarDay } from 'taqweem-core';
import { MonthGrid } from './MonthGrid';

const month = (length: number, gregorianStart?: number): CalendarDay[] =>
  Array.from({ length }, (_, i) => ({
    hijriDay: i + 1,
    gregorianDay: gregorianStart === undefined ? undefined : ((gregorianStart + i - 1) % 31) + 1,
  }));

const dayButtons = (c: HTMLElement) => [...c.querySelectorAll<HTMLButtonElement>('button[data-day]')];
const blanks = (c: HTMLElement) => c.querySelectorAll('.tq-month-grid__blank');
const day = (c: HTMLElement, n: number) => c.querySelector<HTMLButtonElement>(`button[data-day="${n}"]`)!;

describe('MonthGrid', () => {
  itFollowsTheConvention(
    'MonthGrid', MonthGrid, { days: month(30), firstWeekday: 2, 'aria-label': 'Rabiʻ al-Awwal 1448' }, 'tq-month-grid',
  );

  it('is a labelled grid with a weekday row and rows of days', () => {
    render(<MonthGrid days={month(30)} firstWeekday={2} aria-label="Rabiʻ al-Awwal 1448" />);
    expect(screen.getByRole('grid', { name: 'Rabiʻ al-Awwal 1448' })).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader')).toHaveLength(7);
    // 2 blanks + 30 days = 32 cells = 5 rows of days, plus the weekday row.
    expect(screen.getAllByRole('row')).toHaveLength(6);
  });

  it('leaves blanks before day 1 to line it up with its weekday', () => {
    const { container } = render(<MonthGrid days={month(30)} firstWeekday={2} aria-label="m" />);
    expect(blanks(container)).toHaveLength(2);
    expect(dayButtons(container)).toHaveLength(30);
  });

  it('handles a 29-day month with a week that starts on Monday', () => {
    const { container } = render(<MonthGrid days={month(29)} firstWeekday={0} weekStartsOn={1} aria-label="m" />);
    expect(blanks(container)).toHaveLength(6);
    const buttons = dayButtons(container);
    expect(buttons).toHaveLength(29);
    expect(buttons[0]).toHaveAttribute('data-day', '1');
    expect(buttons[28]).toHaveAttribute('data-day', '29');
    expect(screen.getAllByRole('columnheader')[0]).toHaveTextContent('Mon');
  });

  it('leaves no blanks when day 1 falls on the first column', () => {
    const { container } = render(<MonthGrid days={month(30)} firstWeekday={6} weekStartsOn={6} aria-label="m" />);
    expect(blanks(container)).toHaveLength(0);
  });

  it('renders an empty month without failing', () => {
    const { container } = render(<MonthGrid days={[]} firstWeekday={0} aria-label="m" />);
    expect(dayButtons(container)).toHaveLength(0);
    expect(screen.getByRole('grid')).toBeInTheDocument();
  });

  it('can hide the weekday row', () => {
    render(<MonthGrid days={month(30)} firstWeekday={0} showWeekdays={false} aria-label="m" />);
    expect(screen.queryAllByRole('columnheader')).toHaveLength(0);
  });

  it('marks today', () => {
    const { container } = render(<MonthGrid days={month(30)} firstWeekday={2} today={9} aria-label="m" />);
    expect(day(container, 9)).toHaveAttribute('aria-current', 'date');
    expect(day(container, 10)).not.toHaveAttribute('aria-current');
  });

  it('marks the selected day and makes it the only tab stop', () => {
    const { container } = render(<MonthGrid days={month(30)} firstWeekday={2} today={9} selectedDay={12} aria-label="m" />);
    expect(day(container, 12).closest('[role="gridcell"]')).toHaveAttribute('aria-selected', 'true');
    const stops = dayButtons(container).filter((b) => b.tabIndex === 0);
    expect(stops).toEqual([day(container, 12)]);
  });

  it('makes today the tab stop when nothing is selected, and day 1 otherwise', () => {
    const a = render(<MonthGrid days={month(30)} firstWeekday={2} today={9} aria-label="m" />);
    expect(dayButtons(a.container).filter((b) => b.tabIndex === 0)).toEqual([day(a.container, 9)]);
    a.unmount();
    const b = render(<MonthGrid days={month(30)} firstWeekday={2} aria-label="m" />);
    expect(dayButtons(b.container).filter((x) => x.tabIndex === 0)).toEqual([day(b.container, 1)]);
  });

  it('calls onSelectDay when a day is pressed', async () => {
    const onSelectDay = vi.fn();
    const { container } = render(<MonthGrid days={month(30)} firstWeekday={2} onSelectDay={onSelectDay} aria-label="m" />);
    await userEvent.click(day(container, 17));
    expect(onSelectDay).toHaveBeenCalledWith(17);
  });

  it('tints Fridays by default', () => {
    // firstWeekday 2 (Tuesday): day 4 is a Friday, as are 11, 18 and 25.
    const { container } = render(<MonthGrid days={month(30)} firstWeekday={2} aria-label="m" />);
    const fridays = [...container.querySelectorAll('.tq-day-cell--friday button')].map((b) => b.getAttribute('data-day'));
    expect(fridays).toEqual(['4', '11', '18', '25']);
  });

  it('does not tint Fridays when highlightFriday is off', () => {
    const { container } = render(<MonthGrid days={month(30)} firstWeekday={2} highlightFriday={false} aria-label="m" />);
    expect(container.querySelector('.tq-day-cell--friday')).toBeNull();
    expect(container.querySelector('.tq-weekday-row__day--friday')).toBeNull();
  });

  it('shows Gregorian days by default and hides them when asked', () => {
    const shown = render(<MonthGrid days={month(30, 14)} firstWeekday={2} aria-label="m" />);
    expect(shown.container.querySelectorAll('.tq-day-cell__gregorian')).toHaveLength(30);
    shown.unmount();
    const hidden = render(<MonthGrid days={month(30, 14)} firstWeekday={2} showGregorian={false} aria-label="m" />);
    expect(hidden.container.querySelector('.tq-day-cell__gregorian')).toBeNull();
  });

  it('passes density to its cells', () => {
    const { container } = render(<MonthGrid days={month(30)} firstWeekday={2} density="comfortable" aria-label="m" />);
    expect(container.querySelectorAll('.tq-day-cell--comfortable')).toHaveLength(30);
    expect(screen.getByRole('grid')).toHaveClass('tq-month-grid--comfortable');
  });

  it('prints day numbers in Urdu digits when numerals are native', () => {
    const { container } = render(
      <TaqweemProvider locale="ur" numerals="native" theme="light">
        <MonthGrid days={month(30)} firstWeekday={2} aria-label="m" />
      </TaqweemProvider>,
    );
    expect(day(container, 1)).toHaveTextContent('۱');
    expect(day(container, 30)).toHaveTextContent('۳۰');
  });

  describe('keyboard, left to right', () => {
    const setup = (start: number, length = 30) => {
      const utils = render(<MonthGrid days={month(length)} firstWeekday={2} selectedDay={start} aria-label="m" />);
      day(utils.container, start).focus();
      return utils;
    };

    it('moves a day with the horizontal arrows', async () => {
      const { container } = setup(9);
      await userEvent.keyboard('{ArrowRight}');
      expect(day(container, 10)).toHaveFocus();
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
      expect(day(container, 8)).toHaveFocus();
    });

    it('moves a week with the vertical arrows', async () => {
      const { container } = setup(9);
      await userEvent.keyboard('{ArrowDown}');
      expect(day(container, 16)).toHaveFocus();
      await userEvent.keyboard('{ArrowUp}{ArrowUp}');
      expect(day(container, 2)).toHaveFocus();
    });

    it('stops at the first and last day', async () => {
      const first = setup(1);
      await userEvent.keyboard('{ArrowLeft}{ArrowUp}');
      expect(day(first.container, 1)).toHaveFocus();
      first.unmount();
      const last = setup(28);
      await userEvent.keyboard('{ArrowDown}');
      expect(day(last.container, 28)).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}');
      expect(day(last.container, 30)).toHaveFocus();
    });

    it('goes to the ends of the row with Home and End', async () => {
      // firstWeekday 2: the row holding day 9 runs from day 6 (Sunday) to day 12 (Saturday).
      const { container } = setup(9);
      await userEvent.keyboard('{Home}');
      expect(day(container, 6)).toHaveFocus();
      await userEvent.keyboard('{End}');
      expect(day(container, 12)).toHaveFocus();
    });

    it('keeps Home and End inside the month on the first and last rows', async () => {
      const first = setup(3);
      await userEvent.keyboard('{Home}');
      expect(day(first.container, 1)).toHaveFocus();
      first.unmount();
      const last = setup(28);
      await userEvent.keyboard('{End}');
      expect(day(last.container, 30)).toHaveFocus();
    });

    it('moves the tab stop with the focus', async () => {
      const { container } = setup(9);
      await userEvent.keyboard('{ArrowRight}');
      expect(dayButtons(container).filter((b) => b.tabIndex === 0)).toEqual([day(container, 10)]);
    });

    it('selects the focused day with Enter', async () => {
      const onSelectDay = vi.fn();
      const { container } = render(
        <MonthGrid days={month(30)} firstWeekday={2} selectedDay={9} onSelectDay={onSelectDay} aria-label="m" />,
      );
      day(container, 9).focus();
      await userEvent.keyboard('{ArrowRight}{Enter}');
      expect(onSelectDay).toHaveBeenCalledWith(10);
    });
  });

  describe('keyboard, right to left', () => {
    it('reverses the horizontal arrows in Urdu', async () => {
      const { container } = render(
        <TaqweemProvider locale="ur" theme="light">
          <MonthGrid days={month(30)} firstWeekday={2} selectedDay={9} aria-label="m" />
        </TaqweemProvider>,
      );
      day(container, 9).focus();
      await userEvent.keyboard('{ArrowLeft}');
      expect(day(container, 10)).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
      expect(day(container, 9)).toHaveFocus();
    });
  });

  it('follows selectedDay when the parent changes it', () => {
    const { container, rerender } = render(<MonthGrid days={month(30)} firstWeekday={2} selectedDay={9} aria-label="m" />);
    rerender(<MonthGrid days={month(30)} firstWeekday={2} selectedDay={20} aria-label="m" />);
    expect(dayButtons(container).filter((b) => b.tabIndex === 0)).toEqual([day(container, 20)]);
  });
});
