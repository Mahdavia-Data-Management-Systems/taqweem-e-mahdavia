import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import type { Tone } from 'taqweem-core';
import { cx } from '../../utils/cx';
import './Chip.css';

export interface ChipProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  children: ReactNode;
  /** Gives the chip a coloured dot, for a kind of event. */
  tone?: Tone;
  /** For a chip used as a filter. */
  selected?: boolean;
  /** When given, the chip is a toggle button. */
  onClick?(): void;
}

/** A small label: a kind of event, or a filter that can be switched on and off. */
export const Chip = forwardRef<HTMLElement, ChipProps>(function Chip(
  { children, tone, selected = false, onClick, className, ...rest },
  ref,
) {
  const classes = cx('tq-chip', tone && `tq-chip--${tone}`, selected && 'tq-chip--selected', onClick && 'tq-chip--button', className);
  const content = (
    <>
      {tone && <span className="tq-chip__dot" aria-hidden="true" />}
      <span className="tq-chip__label">{children}</span>
    </>
  );
  if (onClick) {
    return (
      <button ref={ref as never} type="button" aria-pressed={selected} className={classes} onClick={onClick} {...rest}>
        {content}
      </button>
    );
  }
  return <span ref={ref} className={classes} {...rest}>{content}</span>;
});
