import { forwardRef, type ReactNode, type SVGAttributes } from 'react';
import { useTaqweem } from '../../provider/context';
import { cx } from '../../utils/cx';
import './Icon.css';

export const ICON_NAMES = [
  'calendar', 'bell', 'search', 'globe', 'chevron-start', 'chevron-end', 'chevron-down',
  'close', 'sun', 'moon', 'check', 'plus', 'list', 'settings',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

/* Drawn for this system on a 24 x 24 grid, 1.5 stroke, round joins. */
const PATHS: Record<IconName, ReactNode> = {
  calendar: (
    <>
      <path d="M4 8.5 12 4l8 4.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M4 11h16M9 15h1.5M13.5 15H15" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" />
      <path d="M10 20.5a2.2 2.2 0 0 0 4 0M12 3v2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c-3 3-3 14 0 17M12 3.5c3 3 3 14 0 17" />
    </>
  ),
  'chevron-start': <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />,
  'chevron-end': <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />,
  'chevron-down': <path d="m5.5 9.5 6.5 6.5 6.5-6.5" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
    </>
  ),
  moon: <path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.2A7 7 0 0 1 15.5 3.5z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  list: <path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01" />,
  settings: (
    <>
      <path d="M12 3.5 14.4 6l3.4-.3.3 3.4L20.5 12l-2.4 2.9-.3 3.4-3.4-.3L12 20.5 9.6 18l-3.4.3-.3-3.4L3.5 12l2.4-2.9.3-3.4 3.4.3z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

const DIRECTIONAL: ReadonlySet<IconName> = new Set(['chevron-start', 'chevron-end']);

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'name'> {
  name: IconName;
  /** Width and height in pixels. Default 20. */
  size?: number;
  /** Accessible name. Leave out when the icon sits beside a text label. */
  label?: string;
}

/** A line icon. `chevron-start` and `chevron-end` point with the reading
 *  direction, so they mirror themselves in Urdu. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = 20, label, className, ...rest },
  ref,
) {
  const { dir } = useTaqweem();
  const flip = dir === 'rtl' && DIRECTIONAL.has(name);
  return (
    <svg
      ref={ref}
      className={cx('tq-icon', flip && 'tq-icon--flip', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
});
