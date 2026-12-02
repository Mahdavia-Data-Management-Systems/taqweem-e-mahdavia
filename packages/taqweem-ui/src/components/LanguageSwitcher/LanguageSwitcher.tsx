import { forwardRef, type HTMLAttributes } from 'react';
import type { Locale } from 'taqweem-core';
import { cx } from '../../utils/cx';
import { SegmentedControl } from '../SegmentedControl';
import './LanguageSwitcher.css';

const LOCALES: Locale[] = ['en', 'ur', 'hi'];
const NAMES: Record<Locale, string> = { en: 'English', ur: 'اردو', hi: 'हिन्दी' };

export interface LanguageSwitcherProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'aria-label'> {
  value: Locale;
  /** Called with the chosen language. Pass it to TaqweemProvider's `locale`. */
  onChange(locale: Locale): void;
  /** Name of the control, in the active language. */
  'aria-label': string;
  /** Shorter names for tight spaces. Each language should stay written in its own script. */
  labels?: Record<Locale, string>;
}

/** Switches between English, Urdu and Hindi. Each language is named in its
 *  own script and font, so people can find theirs whatever the screen is set to. */
export const LanguageSwitcher = forwardRef<HTMLDivElement, LanguageSwitcherProps>(function LanguageSwitcher(
  { value, onChange, labels = NAMES, className, ...rest },
  ref,
) {
  return (
    <SegmentedControl
      ref={ref}
      className={cx('tq-language-switcher', className)}
      value={value}
      onChange={(next) => onChange(next as Locale)}
      options={LOCALES.map((locale) => ({ value: locale, label: labels[locale], lang: locale }))}
      {...rest}
    />
  );
});
