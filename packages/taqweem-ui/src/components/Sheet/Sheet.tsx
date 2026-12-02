import { forwardRef, useId, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { mergeRefs } from '../../utils/mergeRefs';
import { IconButton } from '../IconButton';
import { useModal } from '../shared/useModal';
import './Sheet.css';

export interface SheetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  open: boolean;
  /** Called on Escape, a click outside, or the close button. */
  onClose(): void;
  /** Heading of the sheet, in the active language. It also names it for screen readers. */
  title: string;
  /** Accessible name of the close button. */
  closeLabel: string;
  children: ReactNode;
  /** `auto` (default) rises from the bottom on a phone and sits at the inline end from 960px.
   *  `bottom` and `end` pin it. */
  side?: 'auto' | 'bottom' | 'end';
}

/** A panel over the page for detail that keeps the calendar in view behind it:
 *  the events of a day, a filter list. Rendered in place (no portal), so it
 *  keeps the theme and language of the TaqweemProvider around it. */
export const Sheet = forwardRef<HTMLDivElement, SheetProps>(function Sheet(
  { open, onClose, title, closeLabel, children, side = 'auto', className, onKeyDown, ...rest },
  ref,
) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const modal = useModal(open, onClose, dialogRef);
  if (!open) return null;

  return (
    <div className={cx('tq-sheet__layer', `tq-sheet__layer--${side}`)}>
      <div className="tq-sheet__scrim" onClick={onClose} />
      <div
        ref={mergeRefs(ref, dialogRef)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cx('tq-sheet', `tq-sheet--${side}`, className)}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          modal.onKeyDown(event);
        }}
        {...rest}
      >
        <div className="tq-sheet__header">
          <h2 id={titleId} className="tq-sheet__title">{title}</h2>
          <IconButton icon="close" label={closeLabel} onClick={onClose} />
        </div>
        <div className="tq-sheet__body">{children}</div>
      </div>
    </div>
  );
});
