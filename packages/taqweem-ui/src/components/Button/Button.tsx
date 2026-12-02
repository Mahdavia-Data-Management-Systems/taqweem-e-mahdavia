import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../Icon';
import './Button.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` for the one main action on a screen, `secondary` for the rest, `ghost` for quiet actions. Default `primary`. */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Default `md` (44px tall). `lg` is 52px. */
  size?: 'md' | 'lg';
  /** Stretch to the width of the container. */
  fullWidth?: boolean;
  /** Icon before the label (after it in right-to-left). */
  startIcon?: IconName;
  /** Icon after the label. */
  endIcon?: IconName;
}

/** A text button. Its shape follows the theme: squared in light, pill-shaped in dark. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', fullWidth = false, startIcon, endIcon, type = 'button', className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('tq-button', `tq-button--${variant}`, `tq-button--${size}`, fullWidth && 'tq-button--full', className)}
      {...rest}
    >
      {startIcon && <Icon name={startIcon} size={18} />}
      <span className="tq-button__label">{children}</span>
      {endIcon && <Icon name={endIcon} size={18} />}
    </button>
  );
});
