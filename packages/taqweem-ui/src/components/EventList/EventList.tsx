import { Children, forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './EventList.css';

export interface EventListProps extends HTMLAttributes<HTMLDivElement> {
  /** Usually EventCard elements. Each child becomes a list item. */
  children?: ReactNode;
  /** A title above the list, in the active language. It also names the list for screen readers. */
  heading?: string;
  /** Shown in place of the list when there are no children, usually an EmptyState. */
  empty?: ReactNode;
}

/** A vertical list of events with an optional heading and an empty state. */
export const EventList = forwardRef<HTMLDivElement, EventListProps>(function EventList(
  { children, heading, empty, className, ...rest },
  ref,
) {
  const headingId = useId();
  const items = Children.toArray(children);
  return (
    <div ref={ref} className={cx('tq-event-list', className)} {...rest}>
      {heading && <h3 id={headingId} className="tq-event-list__heading">{heading}</h3>}
      {items.length > 0 ? (
        <ul className="tq-event-list__items" aria-labelledby={heading ? headingId : undefined}>
          {items.map((child, i) => <li key={i} className="tq-event-list__item">{child}</li>)}
        </ul>
      ) : (
        empty
      )}
    </div>
  );
});
