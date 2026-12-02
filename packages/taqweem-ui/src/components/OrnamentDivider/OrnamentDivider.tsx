import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './OrnamentDivider.css';

export interface OrnamentDividerProps extends HTMLAttributes<HTMLDivElement> {
  /** The mark at the centre of the line. Default `star`. */
  motif?: 'star' | 'diamond' | 'none';
}

/** A horizontal rule with a small gold motif at its centre. */
export const OrnamentDivider = forwardRef<HTMLDivElement, OrnamentDividerProps>(function OrnamentDivider(
  { motif = 'star', className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="separator"
      className={cx('tq-ornament-divider', `tq-ornament-divider--${motif}`, className)}
      {...rest}
    >
      {motif !== 'none' && (
        <svg className="tq-ornament-divider__motif" width="16" height="16" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
          <rect x="10" y="10" width="20" height="20" transform="rotate(45 20 20)" />
          {motif === 'star' && <rect x="10" y="10" width="20" height="20" />}
        </svg>
      )}
    </div>
  );
});
