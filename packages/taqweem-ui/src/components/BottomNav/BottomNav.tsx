import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../Icon';
import './BottomNav.css';

export interface BottomNavItem {
  id: string;
  /** Visible label, in the active language. */
  label: string;
  icon: IconName;
}

export interface BottomNavProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'aria-label'> {
  /** Three to five destinations. */
  items: BottomNavItem[];
  /** `id` of the active item. */
  value: string;
  /** Called with the chosen item's `id`. */
  onChange(id: string): void;
  /** Name of the navigation, in the active language. */
  'aria-label': string;
}

/** The app's main navigation. On a phone it is a bar that sticks to the
 *  bottom of its scrolling container; from 960px it becomes a vertical rail.
 *  For the rail, make the parent a row: `display: flex` with the nav first. */
export const BottomNav = forwardRef<HTMLElement, BottomNavProps>(function BottomNav(
  { items, value, onChange, className, ...rest },
  ref,
) {
  return (
    <nav ref={ref} className={cx('tq-bottom-nav', className)} {...rest}>
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            aria-current={active ? 'page' : undefined}
            className={cx('tq-bottom-nav__item', active && 'tq-bottom-nav__item--active')}
            onClick={() => onChange(item.id)}
          >
            <Icon name={item.icon} size={22} />
            <span className="tq-bottom-nav__label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
});
