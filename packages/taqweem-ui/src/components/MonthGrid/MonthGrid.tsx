import { forwardRef, useRef, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import { useTaqweem } from '../../provider/context';
import type { CalendarDay, Weekday } from 'taqweem-core';
import { cx } from '../../utils/cx';
import { mergeRefs } from '../../utils/mergeRefs';
import { DayCell } from '../DayCell';
import { WeekdayRow } from '../WeekdayRow';
import './MonthGrid.css';

const FRIDAY = 5;

export interface MonthGridProps extends Omit<HTMLAttributes<HTMLDivElement>, 'aria-label'> {
  /** The month's days in order: 29 or 30 entries, `hijriDay` running from 1. */
  days: CalendarDay[];
  /** Weekday that day 1 falls on: 0 = Sunday … 6 = Saturday. */
  firstWeekday: Weekday;
  /** First column of the grid. Default 0 (Sunday). */
  weekStartsOn?: Weekday;
  /** Today's day of the month, if today is in this month. */
  today?: number;
  selectedDay?: number;
  onSelectDay?(day: number): void;
  /** `compact` (default) for phones; `comfortable` shows event titles in the cells, for wide screens. */
  density?: 'compact' | 'comfortable';
  /** Tint Fridays. Default true. */
  highlightFriday?: boolean;
  /** Show the small Gregorian day in each cell. Default true. */
  showGregorian?: boolean;
  /** Show the weekday names above the grid. Default true. */
  showWeekdays?: boolean;
  /** Seven weekday names, Sunday first, in place of the built-in ones. */
  weekdayLabels?: readonly string[];
  /** Built-in weekday names: `short` (default) or `long`. */
  weekdayFormat?: 'short' | 'long';
  /** What a screen reader says for each day: return the full date and any
   *  event names in the active language. Without it, a day is read as its numbers. */
  getDayLabel?(day: CalendarDay): string;
  /** Name of the grid for screen readers: the month and year in the active language. */
  'aria-label': string;
}

/** A month of days. Arrow keys move between days (mirrored in right-to-left),
 *  Home and End go to the ends of the week, Enter or Space selects. Only one
 *  day is in the tab order at a time. */
export const MonthGrid = forwardRef<HTMLDivElement, MonthGridProps>(function MonthGrid(
  {
    days, firstWeekday, weekStartsOn = 0, today, selectedDay, onSelectDay, density = 'compact',
    highlightFriday = true, showGregorian = true, showWeekdays = true, weekdayLabels, weekdayFormat,
    getDayLabel, className, onKeyDown, ...rest
  },
  ref,
) {
  const { dir } = useTaqweem();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [focusDay, setFocusDay] = useState(selectedDay ?? today ?? days[0]?.hijriDay ?? 1);

  // Follow the parent when it selects a different day.
  const [lastSelected, setLastSelected] = useState(selectedDay);
  if (selectedDay !== lastSelected) {
    setLastSelected(selectedDay);
    if (selectedDay !== undefined) setFocusDay(selectedDay);
  }

  const lead = (firstWeekday - weekStartsOn + 7) % 7;
  const tabStop = days.some((d) => d.hijriDay === focusDay) ? focusDay : days[0]?.hijriDay;

  const cells: Array<CalendarDay | null> = [...Array<null>(lead).fill(null), ...days];
  while (cells.length % 7 !== 0) cells.push(null);
  const rows = Array.from({ length: cells.length / 7 }, (_, r) => cells.slice(r * 7, r * 7 + 7));

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const button = (event.target as HTMLElement).closest<HTMLElement>('button[data-day]');
    if (!button) return;
    const index = days.findIndex((d) => String(d.hijriDay) === button.dataset.day);
    if (index < 0) return;

    const column = (lead + index) % 7;
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    let next: number;
    switch (event.key) {
      case forward: next = index + 1; break;
      case backward: next = index - 1; break;
      case 'ArrowDown': next = index + 7; break;
      case 'ArrowUp': next = index - 7; break;
      case 'Home': next = Math.max(0, index - column); break;
      case 'End': next = Math.min(days.length - 1, index + (6 - column)); break;
      default: return;
    }
    event.preventDefault();
    if (next < 0 || next >= days.length) return;
    const day = days[next].hijriDay;
    setFocusDay(day);
    rootRef.current?.querySelector<HTMLElement>(`button[data-day="${day}"]`)?.focus();
  }

  return (
    <div
      ref={mergeRefs(ref, rootRef)}
      role="grid"
      className={cx('tq-month-grid', `tq-month-grid--${density}`, className)}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {showWeekdays && (
        <WeekdayRow
          weekStartsOn={weekStartsOn}
          highlightFriday={highlightFriday}
          labels={weekdayLabels}
          format={weekdayFormat}
        />
      )}
      {rows.map((row, r) => (
        <div key={r} role="row" className="tq-month-grid__row">
          {row.map((cell, c) => {
            if (!cell) {
              // Before day 1 it is a blank; after the last day it only fills out the row.
              const leading = r === 0 && c < lead;
              return (
                <div
                  key={`empty-${c}`}
                  role="gridcell"
                  className={leading ? 'tq-month-grid__blank' : 'tq-month-grid__fill'}
                />
              );
            }
            const weekday = (weekStartsOn + c) % 7;
            return (
              <DayCell
                key={cell.hijriDay}
                day={cell.hijriDay}
                gregorianDay={showGregorian ? cell.gregorianDay : undefined}
                events={cell.events}
                density={density}
                isToday={cell.hijriDay === today}
                isSelected={cell.hijriDay === selectedDay}
                isFriday={highlightFriday && weekday === FRIDAY}
                tabIndex={cell.hijriDay === tabStop ? 0 : -1}
                aria-label={getDayLabel?.(cell)}
                onSelect={(day) => {
                  setFocusDay(day);
                  onSelectDay?.(day);
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
});
