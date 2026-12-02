import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { WEEKDAYS } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import type { Weekday } from 'taqweem-core';
import { cx } from '../../utils/cx';
import { HijriDate } from '../HijriDate';
import { MoonPhase, type MoonPhaseName } from '../MoonPhase';
import { OrnamentDivider } from '../OrnamentDivider';
import './TodayCard.css';

export interface TodayCardProps extends HTMLAttributes<HTMLDivElement> {
  day: number;
  /** Hijri month, 1 to 12. */
  month: number;
  year: number;
  /** 0 = Sunday … 6 = Saturday. */
  weekday: Weekday;
  /** Today's Gregorian date. `month` is 1 to 12. */
  gregorian?: { day: number; month: number; year: number };
  /** Text after the Hijri year, such as "AH". */
  eraLabel?: string;
  /** Overrides the built-in weekday name. */
  weekdayName?: string;
  /** Overrides the built-in Hijri month name. */
  monthName?: string;
  /** Overrides the built-in Gregorian month name. */
  gregorianMonthName?: string;
  moonPhase?: MoonPhaseName;
  /** Name of the moon phase in the active language, for screen readers. */
  moonLabel?: string;
  /** Content under a divider: today's events, a short note. */
  children?: ReactNode;
}

/** A summary of today: weekday, Hijri and Gregorian dates, and the moon. */
export const TodayCard = forwardRef<HTMLDivElement, TodayCardProps>(function TodayCard(
  {
    day, month, year, weekday, gregorian, eraLabel, weekdayName, monthName, gregorianMonthName,
    moonPhase, moonLabel, children, className, ...rest
  },
  ref,
) {
  const { locale } = useTaqweem();
  return (
    <div ref={ref} className={cx('tq-today-card', className)} {...rest}>
      <div className="tq-today-card__top">
        <div className="tq-today-card__dates">
          <span className="tq-today-card__weekday">{weekdayName ?? WEEKDAYS[locale][weekday]}</span>
          <HijriDate
            className="tq-today-card__date"
            day={day}
            month={month}
            year={year}
            eraLabel={eraLabel}
            monthName={monthName}
            gregorian={gregorian}
            gregorianMonthName={gregorianMonthName}
            layout="stacked"
          />
        </div>
        {moonPhase && <MoonPhase phase={moonPhase} size={40} label={moonLabel} />}
      </div>
      {children && (
        <>
          <OrnamentDivider />
          <div className="tq-today-card__content">{children}</div>
        </>
      )}
    </div>
  );
});
