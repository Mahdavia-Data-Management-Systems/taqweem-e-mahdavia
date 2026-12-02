import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import '../../styles/field.css';
import './SearchField.css';

export interface SearchFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Accessible name, in the active language. Not shown: the search icon and placeholder carry the meaning visually. */
  label: string;
  value: string;
  /** Called with the new text. */
  onChange(value: string): void;
  /** When given together with `clearLabel`, a clear button appears while there is text. */
  onClear?(): void;
  /** Accessible name of the clear button. Without it the button is not shown. */
  clearLabel?: string;
  placeholder?: string;
}

/** A search box with a leading icon and an optional clear button. */
export const SearchField = forwardRef<HTMLDivElement, SearchFieldProps>(function SearchField(
  { label, value, onChange, onClear, clearLabel, placeholder, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx('tq-search-field', className)} {...rest}>
      <Icon name="search" className="tq-search-field__icon" />
      <input
        type="search"
        className="tq-field__control tq-search-field__input"
        aria-label={label}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {onClear && clearLabel && value !== '' && (
        <button type="button" className="tq-search-field__clear" aria-label={clearLabel} onClick={onClear}>
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
});
