import { forwardRef, type SVGAttributes } from 'react';
import { cx } from '../../utils/cx';
import './CornerOrnament.css';

export interface CornerOrnamentProps extends SVGAttributes<SVGSVGElement> {
  /** Which corner of the nearest `position: relative` ancestor: block side
   *  first, then inline side. `start-start` is top-left in English and
   *  top-right in Urdu. */
  corner: 'start-start' | 'start-end' | 'end-start' | 'end-end';
  /** Width and height in pixels. Default 28. */
  size?: number;
}

/** A small gold bracket with a diamond, for the corners of a card or frame. Decorative. */
export const CornerOrnament = forwardRef<SVGSVGElement, CornerOrnamentProps>(function CornerOrnament(
  { corner, size = 28, className, ...rest },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={cx('tq-corner-ornament', `tq-corner-ornament--${corner}`, className)}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path className="tq-corner-ornament__line" d="M1 27 V7 Q1 1 7 1 H27 M6 20 V10 Q6 6 10 6 H20" />
      <rect className="tq-corner-ornament__gem" x="10.5" y="10.5" width="5" height="5" transform="rotate(45 13 13)" />
    </svg>
  );
});
