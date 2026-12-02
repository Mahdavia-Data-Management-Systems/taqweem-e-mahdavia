import { forwardRef, type SVGAttributes } from 'react';
import { cx } from '../../utils/cx';
import './StarRosette.css';

export interface StarRosetteProps extends SVGAttributes<SVGSVGElement> {
  /** Width and height in pixels. Default 32. */
  size?: number;
  /** Solid star instead of an outline. */
  filled?: boolean;
}

/** The eight-point star (two squares, one turned 45 degrees), the basic
 *  motif of the system's geometric ornament. Decorative. */
export const StarRosette = forwardRef<SVGSVGElement, StarRosetteProps>(function StarRosette(
  { size = 32, filled = false, className, ...rest },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={cx('tq-star-rosette', filled && 'tq-star-rosette--filled', className)}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <rect x="8" y="8" width="24" height="24" />
      <rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)" />
      {!filled && <circle cx="20" cy="20" r="5.5" />}
    </svg>
  );
});
