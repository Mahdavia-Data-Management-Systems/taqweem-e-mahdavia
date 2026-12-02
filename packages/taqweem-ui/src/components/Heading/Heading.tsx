import { forwardRef, type HTMLAttributes } from 'react';
import { directionOf } from 'taqweem-core';
import type { Locale } from 'taqweem-core';
import { cx } from '../../utils/cx';
import './Heading.css';

export interface HeadingProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'lang'> {
  /** Heading level for the document outline. Default 2. */
  level?: 1 | 2 | 3 | 4;
  /** Visual size, independent of level. Default `xl`. */
  size?: 'md' | 'lg' | 'xl' | '2xl';
  /** Set when the heading is in a different language from the screen around it. */
  lang?: Locale;
}

/** A heading in the display face: Marcellus for English, the script's own font otherwise. */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { level = 2, size = 'xl', lang, className, ...rest },
  ref,
) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4';
  return (
    <Tag
      ref={ref}
      className={cx('tq-heading', `tq-heading--${size}`, className)}
      lang={lang}
      dir={lang ? directionOf(lang) : undefined}
      {...rest}
    />
  );
});
