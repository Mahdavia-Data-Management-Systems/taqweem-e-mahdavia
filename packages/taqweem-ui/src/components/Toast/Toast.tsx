import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './Toast.css';

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  /** One short sentence, in the active language. */
  message: string;
  /** Default `neutral`. */
  tone?: 'neutral' | 'success' | 'warning';
  /** One optional action, such as "Undo". */
  action?: { label: string; onClick(): void };
  /** When given together with `dismissLabel`, a dismiss button appears. */
  onDismiss?(): void;
  /** Accessible name of the dismiss button. Without it the button is not shown. */
  dismissLabel?: string;
}

/** A brief confirmation that something happened. Toast is only the message
 *  itself: the app decides where it appears and when it goes away. */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { message, tone = 'neutral', action, onDismiss, dismissLabel, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} role="status" className={cx('tq-toast', `tq-toast--${tone}`, className)} {...rest}>
      <span className="tq-toast__message">{message}</span>
      {action && (
        <button type="button" className="tq-toast__action" onClick={action.onClick}>{action.label}</button>
      )}
      {onDismiss && dismissLabel && (
        <button type="button" className="tq-toast__dismiss" aria-label={dismissLabel} onClick={onDismiss}>
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
});
