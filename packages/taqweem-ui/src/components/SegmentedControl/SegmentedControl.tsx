import { forwardRef, useRef, type HTMLAttributes, type KeyboardEvent } from 'react';
import { directionOf } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import type { Locale } from 'taqweem-core';
import { cx } from '../../utils/cx';
import { mergeRefs } from '../../utils/mergeRefs';
import './SegmentedControl.css';

export interface SegmentedOption {
  value: string;
  label: string;
  /** Set when this label is in a different language from the screen (a language name in its own script). */
  lang?: Locale;
}

export interface SegmentedControlProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'aria-label'> {
  value: string;
  /** Called with the chosen option's value. */
  onChange(value: string): void;
  /** Two to four short options. */
  options: SegmentedOption[];
  /** What is being chosen, in the active language. */
  'aria-label': string;
}

/** A row of mutually exclusive choices that takes effect at once. Arrow keys
 *  move and select, mirrored in right-to-left. */
export const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(function SegmentedControl(
  { value, onChange, options, className, onKeyDown, ...rest },
  ref,
) {
  const { dir } = useTaqweem();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const selectedIndex = options.findIndex((o) => o.value === value);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    let step = 0;
    if (event.key === forward || event.key === 'ArrowDown') step = 1;
    else if (event.key === backward || event.key === 'ArrowUp') step = -1;
    if (step === 0 || options.length === 0) return;
    event.preventDefault();
    const from = selectedIndex < 0 ? 0 : selectedIndex;
    const next = (from + step + options.length) % options.length;
    onChange(options[next].value);
    rootRef.current?.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
  }

  return (
    <div
      ref={mergeRefs(ref, rootRef)}
      role="radiogroup"
      className={cx('tq-segmented-control', className)}
      {...rest}
      onKeyDown={handleKeyDown}
    >
      {options.map((option, i) => {
        const checked = i === selectedIndex;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={checked}
            // With nothing selected, the first option is the way in.
            tabIndex={checked || (selectedIndex < 0 && i === 0) ? 0 : -1}
            className={cx('tq-segmented-control__option', checked && 'tq-segmented-control__option--checked')}
            onClick={() => onChange(option.value)}
          >
            <span
              className="tq-segmented-control__label"
              lang={option.lang}
              dir={option.lang ? directionOf(option.lang) : undefined}
            >
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
});
