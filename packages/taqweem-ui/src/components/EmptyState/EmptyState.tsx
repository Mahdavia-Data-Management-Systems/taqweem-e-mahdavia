import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Emblem } from '../Emblem';
import './EmptyState.css';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** What is empty, in the active language: "No events this month". */
  title: string;
  /** One sentence on what to do next. */
  description?: string;
  /** Show the theme's emblem above the title. Default true. */
  emblem?: boolean;
  /** One button that leads somewhere useful. */
  action?: ReactNode;
}

/** A calm placeholder for a list or screen with nothing in it. */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { title, description, emblem = true, action, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx('tq-empty-state', className)} {...rest}>
      {emblem && <Emblem size={48} />}
      <h3 className="tq-empty-state__title">{title}</h3>
      {description && <p className="tq-empty-state__description">{description}</p>}
      {action && <div className="tq-empty-state__action">{action}</div>}
    </div>
  );
});
