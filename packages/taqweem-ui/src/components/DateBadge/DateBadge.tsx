import { forwardRef, type HTMLAttributes } from 'react';
import { useTaqweem } from '../../provider/context';
import { cx } from '../../utils/cx';
import './DateBadge.css';

export interface DateBadgeProps extends HTMLAttributes<HTMLDivElement> {
  /** Day of the Hijri month. */
  day: number;
  /** Short text under the day, usually an abbreviated month name. */
  label?: string;
}

/** An arch-topped badge carrying a day number, used at the start of an event card. */
export const DateBadge = forwardRef<HTMLDivElement, DateBadgeProps>(function DateBadge(
  { day, label, className, ...rest },
  ref,
) {
  const { formatNumber } = useTaqweem();
  return (
    <div ref={ref} className={cx('tq-date-badge', className)} {...rest}>
      <span className="tq-date-badge__day">{formatNumber(day)}</span>
      {label && <span className="tq-date-badge__label">{label}</span>}
    </div>
  );
});
