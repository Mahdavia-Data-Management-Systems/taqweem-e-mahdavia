import { forwardRef, useId, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/field.css';
import './TextField.css';

export interface TextFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Visible label, in the active language. */
  label: string;
  value: string;
  /** Called with the new text. */
  onChange(value: string): void;
  /** Help text under the field. */
  hint?: string;
  /** Error text under the field. It replaces the hint and marks the field invalid. */
  error?: string;
  type?: 'text' | 'number' | 'email';
  placeholder?: string;
  disabled?: boolean;
}

/** A labelled single-line text input with optional hint or error. */
export const TextField = forwardRef<HTMLDivElement, TextFieldProps>(function TextField(
  { label, value, onChange, hint, error, type = 'text', placeholder, disabled, className, ...rest },
  ref,
) {
  const id = useId();
  const note = error ?? hint;
  const noteId = `${id}-note`;
  return (
    <div ref={ref} className={cx('tq-field', 'tq-text-field', className)} {...rest}>
      <label className="tq-field__label" htmlFor={id}>{label}</label>
      <input
        id={id}
        className="tq-field__control"
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {note && (
        <span id={noteId} className={cx('tq-field__note', error && 'tq-field__note--error')}>{note}</span>
      )}
    </div>
  );
});
