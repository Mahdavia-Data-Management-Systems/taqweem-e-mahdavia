import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './PatternSurface.css';

export interface PatternSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /** `dots` (default) is a quiet dotted ground; `girih` is an eight-point-star tiling. */
  pattern?: 'dots' | 'girih';
  /** How visible the pattern is. Default `faint`. */
  intensity?: 'faint' | 'soft';
}

/** A container with a quiet geometric background behind its content. */
export const PatternSurface = forwardRef<HTMLDivElement, PatternSurfaceProps>(function PatternSurface(
  { pattern = 'dots', intensity = 'faint', className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('tq-pattern-surface', `tq-pattern-surface--${pattern}`, `tq-pattern-surface--${intensity}`, className)}
      {...rest}
    >
      <div className="tq-pattern-surface__content">{children}</div>
    </div>
  );
});
