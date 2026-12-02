import { forwardRef, type HTMLAttributes } from 'react';
import { GREGORIAN_MONTHS, HIJRI_MONTHS } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import { cx } from '../../utils/cx';
import './HijriDate.css';

export interface HijriDateProps extends HTMLAttributes<HTMLSpanElement> {
  day: number;
  /** Hijri month, 1 (Muharram) to 12 (Dhu al-Hijjah). */
  month: number;
  year: number;
  /** The matching Gregorian date, shown after the Hijri one. `month` is 1 to 12. */
  gregorian?: { day: number; month: number; year: number };
  /** Text after the Hijri year, such as "AH" or "ھ". */
  eraLabel?: string;
  /** `inline` (default) puts both dates on one line; `stacked` puts the Gregorian date beneath. */
  layout?: 'inline' | 'stacked';
  /** Overrides the built-in Hijri month name. */
  monthName?: string;
  /** Overrides the built-in Gregorian month name. */
  gregorianMonthName?: string;
}

/** A Hijri date written out in the active language, optionally with the Gregorian date beside it. */
export const HijriDate = forwardRef<HTMLSpanElement, HijriDateProps>(function HijriDate(
  { day, month, year, gregorian, eraLabel, layout = 'inline', monthName, gregorianMonthName, className, ...rest },
  ref,
) {
  const { locale, formatNumber } = useTaqweem();
  const hijriMonth = monthName ?? HIJRI_MONTHS[locale][month - 1] ?? formatNumber(month);
  const hijri = [formatNumber(day), hijriMonth, formatNumber(year), eraLabel].filter(Boolean).join(' ');

  return (
    <span ref={ref} className={cx('tq-hijri-date', `tq-hijri-date--${layout}`, className)} {...rest}>
      <span className="tq-hijri-date__hijri">{hijri}</span>
      {gregorian && (
        <span className="tq-hijri-date__gregorian">
          {[
            formatNumber(gregorian.day),
            gregorianMonthName ?? GREGORIAN_MONTHS[locale][gregorian.month - 1] ?? formatNumber(gregorian.month),
            formatNumber(gregorian.year),
          ].join(' ')}
        </span>
      )}
    </span>
  );
});
