import { forwardRef, type LabelHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './Checkbox.css';

export interface CheckboxProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'onChange'> {
  checked: boolean;
  /** Called with the state the user is asking for. */
  onChange(checked: boolean): void;
  /** Visible label, in the active language. */
  label: string;
  disabled?: boolean;
}

/** A checkbox with its label. */
export const Checkbox = forwardRef<HTMLLabelElement, CheckboxProps>(function Checkbox(
  { checked, onChange, label, disabled = false, className, ...rest },
  ref,
) {
  return (
    <label ref={ref} className={cx('tq-checkbox', disabled && 'tq-checkbox--disabled', className)} {...rest}>
      <input
        type="checkbox"
        className="tq-checkbox__input"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="tq-checkbox__box">
        <Icon name="check" size={16} />
      </span>
      <span className="tq-checkbox__label">{label}</span>
    </label>
  );
});
