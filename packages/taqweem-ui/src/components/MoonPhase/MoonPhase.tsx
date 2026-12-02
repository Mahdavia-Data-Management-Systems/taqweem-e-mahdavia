import { forwardRef, type SVGAttributes } from 'react';
import { cx } from '../../utils/cx';
import './MoonPhase.css';

export const MOON_PHASES = [
  'new', 'waxing-crescent', 'first-quarter', 'waxing-gibbous',
  'full', 'waning-gibbous', 'last-quarter', 'waning-crescent',
] as const;

export type MoonPhaseName = (typeof MOON_PHASES)[number];

/* The lit part of a disc of radius 9 centred at 12,12, as seen from the
   northern hemisphere (waxing is lit on the right). */
const LIT: Record<MoonPhaseName, string | null> = {
  new: null,
  'waxing-crescent': 'M12 3 A9 9 0 0 1 12 21 A5 9 0 0 0 12 3 Z',
  'first-quarter': 'M12 3 A9 9 0 0 1 12 21 Z',
  'waxing-gibbous': 'M12 3 A9 9 0 0 1 12 21 A5 9 0 0 1 12 3 Z',
  full: 'M12 3 A9 9 0 0 1 12 21 A9 9 0 0 1 12 3 Z',
  'waning-gibbous': 'M12 3 A9 9 0 0 0 12 21 A5 9 0 0 0 12 3 Z',
  'last-quarter': 'M12 3 A9 9 0 0 0 12 21 Z',
  'waning-crescent': 'M12 3 A9 9 0 0 0 12 21 A5 9 0 0 1 12 3 Z',
};

export interface MoonPhaseProps extends SVGAttributes<SVGSVGElement> {
  phase: MoonPhaseName;
  /** Width and height in pixels. Default 20. */
  size?: number;
  /** Accessible name, in the active language. Leave out when the phase is named in text nearby. */
  label?: string;
}

/** A small moon showing one of the eight phases. It does not mirror in
 *  right-to-left: the moon looks the same whatever language you read. */
export const MoonPhase = forwardRef<SVGSVGElement, MoonPhaseProps>(function MoonPhase(
  { phase, size = 20, label, className, ...rest },
  ref,
) {
  const lit = LIT[phase];
  return (
    <svg
      ref={ref}
      className={cx('tq-moon-phase', `tq-moon-phase--${phase}`, className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      focusable="false"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    >
      <circle className="tq-moon-phase__disc" cx="12" cy="12" r="9" />
      {lit && <path className="tq-moon-phase__lit" d={lit} />}
    </svg>
  );
});
