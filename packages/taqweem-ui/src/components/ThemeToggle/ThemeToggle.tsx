import { forwardRef, type ButtonHTMLAttributes } from 'react';
import type { Theme } from 'taqweem-core';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './ThemeToggle.css';

export interface ThemeToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'onChange' | 'children'> {
  /** The theme showing now. */
  value: Theme;
  /** Called with the other theme. Pass it to TaqweemProvider's `theme`. */
  onChange(theme: Theme): void;
  /** Accessible name while dark is showing, e.g. "Switch to light theme". */
  lightLabel: string;
  /** Accessible name while light is showing, e.g. "Switch to dark theme". */
  darkLabel: string;
}

/** A round button that flips between the light and dark themes. It shows
 *  where it leads: a moon in light, a sun in dark. */
export const ThemeToggle = forwardRef<HTMLButtonElement, ThemeToggleProps>(function ThemeToggle(
  { value, onChange, lightLabel, darkLabel, className, onClick, ...rest },
  ref,
) {
  const target: Theme = value === 'dark' ? 'light' : 'dark';
  return (
    <button
      ref={ref}
      type="button"
      aria-label={target === 'dark' ? darkLabel : lightLabel}
      className={cx('tq-theme-toggle', `tq-theme-toggle--to-${target}`, className)}
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onChange(target);
      }}
    >
      <Icon name={target === 'dark' ? 'moon' : 'sun'} />
    </button>
  );
});
