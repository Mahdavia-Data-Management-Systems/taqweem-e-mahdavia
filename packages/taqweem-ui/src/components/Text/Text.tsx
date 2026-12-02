import { forwardRef, type HTMLAttributes } from 'react';
import { directionOf } from 'taqweem-core';
import type { Locale } from 'taqweem-core';
import { cx } from '../../utils/cx';
import './Text.css';

export interface TextProps extends Omit<HTMLAttributes<HTMLElement>, 'lang'> {
  /** Element to render. Default `p`. */
  as?: 'p' | 'span' | 'div';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'muted' | 'accent';
  /** Set when this line is in a different language from the screen around it.
   *  It picks that script's font, line height and direction. */
  lang?: Locale;
}

/** Body text in the active language's font. */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { as: Tag = 'p', size = 'md', tone = 'default', lang, className, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref as never}
      className={cx('tq-text', `tq-text--${size}`, tone !== 'default' && `tq-text--${tone}`, className)}
      lang={lang}
      dir={lang ? directionOf(lang) : undefined}
      {...rest}
    />
  );
});
