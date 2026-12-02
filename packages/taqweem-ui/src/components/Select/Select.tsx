import { forwardRef, useId, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import '../../styles/field.css';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Visible label, in the active language. */
  label: string;
  value: string;
  /** Called with the chosen option's value. */
  onChange(value: string): void;
  options: SelectOption[];
  disabled?: boolean;
}

/** A labelled dropdown built on the native select, so phones show their own picker. */
export const Select = forwardRef<HTMLDivElement, SelectProps>(function Select(
  { label, value, onChange, options, disabled, className, ...rest },
  ref,
) {
  const id = useId();
  return (
    <div ref={ref} className={cx('tq-field', 'tq-select', className)} {...rest}>
      <label className="tq-field__label" htmlFor={id}>{label}</label>
      <span className="tq-select__wrap">
        <select
          id={id}
          className="tq-field__control tq-select__control"
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Icon name="chevron-down" size={18} className="tq-select__chevron" />
      </span>
    </div>
  );
});
