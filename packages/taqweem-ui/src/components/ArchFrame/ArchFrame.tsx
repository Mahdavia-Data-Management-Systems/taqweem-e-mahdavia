import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './ArchFrame.css';

export interface ArchFrameProps extends HTMLAttributes<HTMLDivElement> {
  /** `pointed` (default) is a plain pointed arch; `ogee` has the S-curved, onion-like top. */
  variant?: 'pointed' | 'ogee';
}

const OUTLINES = {
  pointed: 'M1 100 V38 Q1 14 50 1 Q99 14 99 38 V100 Z',
  ogee: 'M1 100 V44 C1 26 36 24 50 1 C64 24 99 26 99 44 V100 Z',
};

/** Frames its content in an arch, like a mihrab niche. Use it for a featured
 *  date or a short text, not for long content. */
export const ArchFrame = forwardRef<HTMLDivElement, ArchFrameProps>(function ArchFrame(
  { variant = 'pointed', className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx('tq-arch-frame', `tq-arch-frame--${variant}`, className)} {...rest}>
      <svg
        className="tq-arch-frame__shape"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d={OUTLINES[variant]} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="tq-arch-frame__content">{children}</div>
    </div>
  );
});
