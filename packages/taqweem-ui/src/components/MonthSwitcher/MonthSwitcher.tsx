import { forwardRef, type HTMLAttributes } from 'react';
import { HIJRI_MONTHS } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './MonthSwitcher.css';

export interface MonthSwitcherProps extends HTMLAttributes<HTMLDivElement> {
  /** Hijri month, 1 to 12. */
  month: number;
  year: number;
  /** Overrides the built-in month name. */
  monthName?: string;
  onPrevious(): void;
  onNext(): void;
  /** Accessible name of the previous button, in the active language. */
  previousLabel: string;
  /** Accessible name of the next button, in the active language. */
  nextLabel: string;
  /** When given, the month and year become a button (to open a month or year picker). */
  onTitleClick?(): void;
}

/** Previous and next buttons around the month and year. In right-to-left the
 *  buttons swap sides and their arrows mirror, so "previous" always points
 *  back along the reading direction. */
export const MonthSwitcher = forwardRef<HTMLDivElement, MonthSwitcherProps>(function MonthSwitcher(
  { month, year, monthName, onPrevious, onNext, previousLabel, nextLabel, onTitleClick, className, ...rest },
  ref,
) {
  const { locale, formatNumber } = useTaqweem();
  const title = `${monthName ?? HIJRI_MONTHS[locale][month - 1] ?? formatNumber(month)} ${formatNumber(year)}`;
  return (
    <div ref={ref} className={cx('tq-month-switcher', className)} {...rest}>
      <button type="button" className="tq-month-switcher__step" aria-label={previousLabel} onClick={onPrevious}>
        <Icon name="chevron-start" />
      </button>
      {onTitleClick ? (
        <button type="button" className="tq-month-switcher__title tq-month-switcher__title--button" onClick={onTitleClick}>
          {title}
          <Icon name="chevron-down" size={16} />
        </button>
      ) : (
        <span className="tq-month-switcher__title" aria-live="polite">{title}</span>
      )}
      <button type="button" className="tq-month-switcher__step" aria-label={nextLabel} onClick={onNext}>
        <Icon name="chevron-end" />
      </button>
    </div>
  );
});
