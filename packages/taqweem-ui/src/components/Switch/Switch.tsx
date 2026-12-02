import { forwardRef, type LabelHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './Switch.css';

export interface SwitchProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'onChange'> {
  checked: boolean;
  /** Called with the state the user is asking for. */
  onChange(checked: boolean): void;
  /** Visible label, in the active language. */
  label: string;
  disabled?: boolean;
}

/** An on/off setting that takes effect at once. For a choice confirmed later with a button, use Checkbox. */
export const Switch = forwardRef<HTMLLabelElement, SwitchProps>(function Switch(
  { checked, onChange, label, disabled = false, className, ...rest },
  ref,
) {
  return (
    <label ref={ref} className={cx('tq-switch', disabled && 'tq-switch--disabled', className)} {...rest}>
      <span className="tq-switch__label">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className="tq-switch__control"
        onClick={() => onChange(!checked)}
      >
        <span className="tq-switch__thumb" />
      </button>
    </label>
  );
});
