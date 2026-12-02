import { forwardRef, type HTMLAttributes } from 'react';
import type { Tone } from 'taqweem-core';
import { cx } from '../../utils/cx';
import './EventMarker.css';

export interface EventMarkerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Colour of the mark. Default `terracotta`. */
  tone?: Tone;
  /** Default `diamond`. */
  shape?: 'diamond' | 'dot';
}

/** The small mark that says "this day has an event". Decorative: the event's
 *  name must be available as text elsewhere. */
export const EventMarker = forwardRef<HTMLSpanElement, EventMarkerProps>(function EventMarker(
  { tone = 'terracotta', shape = 'diamond', className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cx('tq-event-marker', `tq-event-marker--${tone}`, `tq-event-marker--${shape}`, className)}
      {...rest}
    />
  );
});
