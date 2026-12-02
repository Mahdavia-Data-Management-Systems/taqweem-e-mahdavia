import { forwardRef, type HTMLAttributes } from 'react';
import { useTaqweem } from '../../provider/context';
import type { CalendarEvent } from 'taqweem-core';
import { cx } from '../../utils/cx';
import { EventMarker } from '../EventMarker';
import './DayCell.css';

/** Most marks a compact cell shows before it switches to a "+n" count. */
const MAX_MARKS = 3;

export interface DayCellProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect' | 'tabIndex' | 'aria-label'> {
  /** Day of the Hijri month. */
  day: number;
  /** Gregorian day shown small beneath the Hijri day. */
  gregorianDay?: number;
  events?: CalendarEvent[];
  isToday?: boolean;
  isSelected?: boolean;
  isFriday?: boolean;
  /** A day that belongs to the previous or next month: shown dimmed and not selectable. */
  isOutside?: boolean;
  /** `compact` (default) shows marks under the number; `comfortable` shows the first event's title, for wide screens. */
  density?: 'compact' | 'comfortable';
  onSelect?(day: number): void;
  /** Applied to the button inside the cell. MonthGrid uses it for arrow-key navigation. */
  tabIndex?: number;
  /** Applied to the button. Give the full date and event names in the active language. */
  'aria-label'?: string;
}

/** One day in the month grid. The root is the grid cell; the button inside it
 *  takes focus and presses. */
export const DayCell = forwardRef<HTMLDivElement, DayCellProps>(function DayCell(
  {
    day, gregorianDay, events = [], isToday = false, isSelected = false, isFriday = false,
    isOutside = false, density = 'compact', onSelect, tabIndex, 'aria-label': ariaLabel,
    className, ...rest
  },
  ref,
) {
  const { formatNumber } = useTaqweem();
  const comfortable = density === 'comfortable';
  const shown = comfortable ? 1 : MAX_MARKS;
  const extra = Math.max(0, events.length - shown);

  return (
    <div
      ref={ref}
      role="gridcell"
      aria-selected={isSelected}
      className={cx(
        'tq-day-cell',
        `tq-day-cell--${density}`,
        isToday && 'tq-day-cell--today',
        isSelected && 'tq-day-cell--selected',
        isFriday && 'tq-day-cell--friday',
        isOutside && 'tq-day-cell--outside',
        events.length > 0 && 'tq-day-cell--has-events',
        className,
      )}
      {...rest}
    >
      <button
        type="button"
        className="tq-day-cell__button"
        disabled={isOutside}
        tabIndex={tabIndex}
        aria-label={ariaLabel}
        aria-current={isToday ? 'date' : undefined}
        data-day={day}
        onClick={() => onSelect?.(day)}
      >
        <span className="tq-day-cell__day">{formatNumber(day)}</span>
        {gregorianDay !== undefined && (
          <span className="tq-day-cell__gregorian">{formatNumber(gregorianDay)}</span>
        )}
        {events.length > 0 && (
          <span className="tq-day-cell__events">
            {comfortable ? (
              <span className="tq-day-cell__title">
                <EventMarker tone={events[0].tone} />
                <span className="tq-day-cell__title-text">{events[0].title}</span>
              </span>
            ) : (
              <>
                {events.slice(0, MAX_MARKS).map((e) => <EventMarker key={e.id} tone={e.tone} />)}
                <span className="tq-visually-hidden">{events.map((e) => e.title).join(', ')}</span>
              </>
            )}
            {extra > 0 && <span className="tq-day-cell__more">+{formatNumber(extra)}</span>}
          </span>
        )}
      </button>
    </div>
  );
});
