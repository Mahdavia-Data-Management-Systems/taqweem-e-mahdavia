import { forwardRef, type HTMLAttributes } from 'react';
import { WEEKDAYS, WEEKDAYS_SHORT } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import type { Weekday } from 'taqweem-core';
import { cx } from '../../utils/cx';
import './WeekdayRow.css';

const FRIDAY = 5;

export interface WeekdayRowProps extends HTMLAttributes<HTMLDivElement> {
  /** First column: 0 = Sunday (default) … 6 = Saturday. */
  weekStartsOn?: Weekday;
  /** Default `short`. */
  format?: 'short' | 'long';
  /** Seven names, Sunday first, to use instead of the built-in ones. */
  labels?: readonly string[];
  /** Seven full names, Sunday first, read out by screen readers in place of
   *  short `labels`. Without it, custom labels are read as they are. */
  longLabels?: readonly string[];
  /** Tint Friday. Default true. */
  highlightFriday?: boolean;
}

/** The row of weekday names above a month grid, in the active language. */
export const WeekdayRow = forwardRef<HTMLDivElement, WeekdayRowProps>(function WeekdayRow(
  { weekStartsOn = 0, format = 'short', labels, longLabels, highlightFriday = true, className, ...rest },
  ref,
) {
  const { locale } = useTaqweem();
  const custom = labels && labels.length === 7 ? labels : undefined;
  const names = custom ?? (format === 'long' ? WEEKDAYS[locale] : WEEKDAYS_SHORT[locale]);
  // What a screen reader says: the app's long names, else (for custom labels)
  // the labels themselves, else the built-in full names.
  const long = longLabels && longLabels.length === 7 ? longLabels : custom ?? WEEKDAYS[locale];
  const order = Array.from({ length: 7 }, (_, i) => (weekStartsOn + i) % 7);

  return (
    <div ref={ref} role="row" className={cx('tq-weekday-row', className)} {...rest}>
      {order.map((weekday) => (
        <span
          key={weekday}
          role="columnheader"
          aria-label={names[weekday] === long[weekday] ? undefined : long[weekday]}
          className={cx(
            'tq-weekday-row__day',
            highlightFriday && weekday === FRIDAY && 'tq-weekday-row__day--friday',
          )}
        >
          {names[weekday]}
        </span>
      ))}
    </div>
  );
});
