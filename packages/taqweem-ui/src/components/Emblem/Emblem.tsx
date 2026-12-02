import { forwardRef, type SVGAttributes } from 'react';
import { useTaqweem } from '../../provider/context';
import { cx } from '../../utils/cx';
import './Emblem.css';

export interface EmblemProps extends SVGAttributes<SVGSVGElement> {
  /** Leave out to follow the theme: a star in light, a crescent in dark. */
  variant?: 'star' | 'crescent';
  /** Width and height in pixels. Default 36. */
  size?: number;
}

/** The mark that crowns a header or an empty state. Decorative. */
export const Emblem = forwardRef<SVGSVGElement, EmblemProps>(function Emblem(
  { variant, size = 36, className, ...rest },
  ref,
) {
  const { ornament } = useTaqweem();
  const kind = variant ?? ornament.emblem;
  return (
    <svg
      ref={ref}
      className={cx('tq-emblem', `tq-emblem--${kind}`, className)}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {kind === 'star' ? (
        <g className="tq-emblem__line">
          <rect x="7" y="7" width="26" height="26" />
          <rect x="7" y="7" width="26" height="26" transform="rotate(45 20 20)" />
          <rect x="13.5" y="13.5" width="13" height="13" transform="rotate(45 20 20)" />
          <circle cx="20" cy="20" r="3" />
        </g>
      ) : (
        <g className="tq-emblem__fill">
          <path d="M26.5 5.5a15 15 0 1 0 8 22.5A12 12 0 0 1 26.5 5.5z" />
          <path d="m30.5 10 1.3 2.9 3.2.3-2.4 2.1.7 3.1-2.8-1.6-2.8 1.6.7-3.1-2.4-2.1 3.2-.3z" />
        </g>
      )}
    </svg>
  );
});
