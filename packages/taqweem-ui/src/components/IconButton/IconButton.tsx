import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../Icon';
import './IconButton.css';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  icon: IconName;
  /** What the button does, in the active language. Required: the icon alone says nothing to a screen reader. */
  label: string;
  /** Default `ghost`. `filled` uses the accent colour. */
  variant?: 'ghost' | 'filled';
}

/** A round, icon-only button, 44px across. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'ghost', type = 'button', className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cx('tq-icon-button', `tq-icon-button--${variant}`, className)}
      {...rest}
    >
      <Icon name={icon} />
    </button>
  );
});
