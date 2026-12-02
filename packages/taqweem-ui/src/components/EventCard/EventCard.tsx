import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { HIJRI_MONTHS } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import type { Tone } from 'taqweem-core';
import { cx } from '../../utils/cx';
import { DateBadge } from '../DateBadge';
import './EventCard.css';

export interface EventCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
  title: string;
  /** Day of the Hijri month the event falls on. */
  day: number;
  /** Hijri month, 1 to 12. Read out with the day for screen readers. */
  month: number;
  /** Overrides the built-in month name in the date read out by screen readers. */
  monthName?: string;
  /** Short text under the day in the badge, such as an abbreviated month name. */
  monthLabel?: string;
  description?: string;
  /** Colour of the card's accent edge. Default `gold`. */
  tone?: Tone;
  /** A line under the description: a recurrence note, a chip. */
  meta?: ReactNode;
  /** When given, the whole card is a button. */
  onClick?(): void;
}

/** One event: an arched date badge, the title, and optional detail. */
export const EventCard = forwardRef<HTMLElement, EventCardProps>(function EventCard(
  { title, day, month, monthName, monthLabel, description, tone = 'gold', meta, onClick, className, ...rest },
  ref,
) {
  const { locale, formatNumber } = useTaqweem();
  const fullDate = `${formatNumber(day)} ${monthName ?? HIJRI_MONTHS[locale][month - 1] ?? formatNumber(month)}`;
  const classes = cx('tq-event-card', `tq-event-card--${tone}`, onClick && 'tq-event-card--button', className);
  const body = (
    <>
      <DateBadge day={day} label={monthLabel} aria-hidden="true" />
      <span className="tq-event-card__body">
        {/* A heading cannot sit inside a button, so a clickable card uses a plain element. */}
        {onClick
          ? <span className="tq-event-card__title">{title}</span>
          : <h3 className="tq-event-card__title">{title}</h3>}
        <span className="tq-visually-hidden">{fullDate}</span>
        {description && <span className="tq-event-card__description">{description}</span>}
        {meta && <span className="tq-event-card__meta">{meta}</span>}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button ref={ref as never} type="button" className={classes} onClick={onClick} {...rest}>
        {body}
      </button>
    );
  }
  return <article ref={ref} className={classes} {...rest}>{body}</article>;
});
