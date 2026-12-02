import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './Skeleton.css';

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** `text` (default) is one line of text; `block` a rectangle; `circle` a round mark. */
  variant?: 'text' | 'block' | 'circle';
  /** Any CSS length. Default: the full width for text and block, 40px for a circle. */
  width?: string;
  /** Any CSS length. Default: one line for text, 80px for a block, 40px for a circle. */
  height?: string;
}

/** A quiet placeholder shown while content loads. Hidden from screen readers:
 *  announce loading on the container instead (`aria-busy`). */
export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton(
  { variant = 'text', width, height, className, style, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cx('tq-skeleton', `tq-skeleton--${variant}`, className)}
      style={{ ...style, ...(width ? { inlineSize: width } : null), ...(height ? { blockSize: height } : null) }}
      {...rest}
    />
  );
});
