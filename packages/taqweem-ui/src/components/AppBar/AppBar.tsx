import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { PatternBand } from '../PatternBand';
import './AppBar.css';

export interface AppBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Centre content: the app or screen name. */
  title?: ReactNode;
  /** Leading controls: a back or menu button. */
  start?: ReactNode;
  /** Trailing controls: search, language, theme. */
  end?: ReactNode;
  /** Show the theme's patterned edge along the bottom. Default false: use it when no MonthHeader follows. */
  band?: boolean;
}

/** The top bar of a screen, in the header colour. The title stays centred
 *  whatever sits either side of it. */
export const AppBar = forwardRef<HTMLElement, AppBarProps>(function AppBar(
  { title, start, end, band = false, className, ...rest },
  ref,
) {
  return (
    <header ref={ref} className={cx('tq-app-bar', band && 'tq-app-bar--band', className)} {...rest}>
      <div className="tq-app-bar__start">{start}</div>
      <div className="tq-app-bar__title">{title}</div>
      <div className="tq-app-bar__end">{end}</div>
      {band && <PatternBand />}
    </header>
  );
});
