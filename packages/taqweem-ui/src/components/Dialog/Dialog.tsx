import { forwardRef, useId, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { mergeRefs } from '../../utils/mergeRefs';
import { IconButton } from '../IconButton';
import { useModal } from '../shared/useModal';
import './Dialog.css';

export interface DialogProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  open: boolean;
  /** Called on Escape, a click outside, or the close button. */
  onClose(): void;
  /** Heading of the dialog, in the active language. It also names it for screen readers. */
  title: string;
  /** Accessible name of the close button. */
  closeLabel: string;
  children: ReactNode;
  /** Buttons at the foot of the dialog: the main action last. */
  actions?: ReactNode;
}

/** A small centred window for a short task that needs an answer: choosing a
 *  date to jump to, confirming a change. For browsing detail, use Sheet. */
export const Dialog = forwardRef<HTMLDivElement, DialogProps>(function Dialog(
  { open, onClose, title, closeLabel, children, actions, className, onKeyDown, ...rest },
  ref,
) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const modal = useModal(open, onClose, dialogRef);
  if (!open) return null;

  return (
    <div className="tq-dialog__layer">
      <div className="tq-dialog__scrim" onClick={onClose} />
      <div
        ref={mergeRefs(ref, dialogRef)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cx('tq-dialog', className)}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          modal.onKeyDown(event);
        }}
        {...rest}
      >
        <div className="tq-dialog__header">
          <h2 id={titleId} className="tq-dialog__title">{title}</h2>
          <IconButton icon="close" label={closeLabel} onClick={onClose} />
        </div>
        <div className="tq-dialog__body">{children}</div>
        {actions && <div className="tq-dialog__actions">{actions}</div>}
      </div>
    </div>
  );
});
