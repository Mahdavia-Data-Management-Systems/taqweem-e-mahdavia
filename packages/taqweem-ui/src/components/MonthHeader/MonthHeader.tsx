import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { HIJRI_MONTHS } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import { cx } from '../../utils/cx';
import { Emblem } from '../Emblem';
import { Heading } from '../Heading';
import { PatternBand } from '../PatternBand';
import './MonthHeader.css';

export interface MonthHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Hijri month, 1 (Muharram) to 12 (Dhu al-Hijjah). */
  month: number;
  year: number;
  /** Overrides the built-in month name. */
  monthName?: string;
  /** Text after the year, such as "AH" or "ھ". */
  eraLabel?: string;
  /** Show the theme's emblem above the name. Default true. */
  emblem?: boolean;
  /** Show the theme's patterned edge along the bottom. Default true. */
  band?: boolean;
  /** Controls for the top row: a "today" button, a language switcher. */
  actions?: ReactNode;
  /** Extra content under the year. */
  children?: ReactNode;
}

/** The coloured header of the month screen: emblem, month name in the active
 *  language, year, and the theme's patterned edge where it meets the page. */
export const MonthHeader = forwardRef<HTMLDivElement, MonthHeaderProps>(function MonthHeader(
  { month, year, monthName, eraLabel, emblem = true, band = true, actions, children, className, ...rest },
  ref,
) {
  const { locale, formatNumber } = useTaqweem();
  const name = monthName ?? HIJRI_MONTHS[locale][month - 1] ?? formatNumber(month);
  return (
    <div ref={ref} className={cx('tq-month-header', band && 'tq-month-header--band', className)} {...rest}>
      {actions && <div className="tq-month-header__actions">{actions}</div>}
      {emblem && <Emblem className="tq-month-header__emblem" />}
      <Heading level={2} size="2xl" className="tq-month-header__name">{name}</Heading>
      <p className="tq-month-header__year">{[formatNumber(year), eraLabel].filter(Boolean).join(' ')}</p>
      {children}
      {band && <PatternBand />}
    </div>
  );
});
