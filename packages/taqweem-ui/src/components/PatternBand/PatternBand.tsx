import { forwardRef, useId, type SVGAttributes } from 'react';
import { useTaqweem } from '../../provider/context';
import { cx } from '../../utils/cx';
import './PatternBand.css';

export type PatternBandVariant = 'zigzag' | 'scallop' | 'arch';

export interface PatternBandProps extends Omit<SVGAttributes<SVGSVGElement>, 'height'> {
  /** Leave out to follow the theme: zigzag in light, scallop in dark. */
  variant?: PatternBandVariant;
  /** Height in pixels. Default 22. */
  height?: number;
  /** `bottom` (default) sits at the lower edge of its container with the
   *  teeth pointing up; `top` sits at the upper edge, teeth pointing down. */
  position?: 'top' | 'bottom';
}

/** One repeat of each edge. The path is the part of the band that belongs to
 *  the header: everything above the teeth. The teeth themselves are left
 *  unpainted, so whatever lies behind the band shows through them. */
function tile(variant: PatternBandVariant, h: number): { width: number; d: string } {
  switch (variant) {
    case 'scallop': {
      const w = 20;
      const r = Math.min(w / 2, h);
      return { width: w, d: `M0 0 H${w} V${h} A${w / 2} ${r} 0 0 0 0 ${h} Z` };
    }
    case 'arch': {
      const w = 30;
      const s = h * 0.45;
      return { width: w, d: `M0 0 H${w} V${s} Q${w} ${s * 0.35} ${w / 2} 0 Q0 ${s * 0.35} 0 ${s} Z` };
    }
    default: {
      const w = 15;
      return { width: w, d: `M0 0 H${w} V${h} L${w / 2} ${h * 0.35} L0 ${h} Z` };
    }
  }
}

/** A decorative edge that repeats across the full width of its container, so
 *  the page below appears to rise into a header.
 *
 *  It paints the header's side of the edge (in the header colour, or the
 *  container's `color` if you set one on the band) and leaves the teeth
 *  transparent, so the real page background shows through, gradient included.
 *  The `position: relative` container must therefore leave the band's strip
 *  unpainted: stop its own background one pixel inside the band, as AppBar and
 *  MonthHeader do. */
export const PatternBand = forwardRef<SVGSVGElement, PatternBandProps>(function PatternBand(
  { variant, height = 22, position = 'bottom', className, ...rest },
  ref,
) {
  const { ornament } = useTaqweem();
  const kind = variant ?? ornament.edge;
  const id = useId();
  const { width, d } = tile(kind, height);
  return (
    <svg
      ref={ref}
      className={cx('tq-pattern-band', `tq-pattern-band--${kind}`, `tq-pattern-band--${position}`, className)}
      width="100%"
      height={height}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse">
          <path d={d} />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
});
