import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { CornerOrnament } from '../CornerOrnament';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** `corners` adds a small gold ornament to each corner, for a featured card. Default `none`. */
  ornament?: 'none' | 'corners';
  /** Default `md`. */
  padding?: 'sm' | 'md' | 'lg';
  /** Element to render. Default `div`. */
  as?: 'div' | 'section' | 'article';
}

/** A surface that groups related content. */
export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { ornament = 'none', padding = 'md', as: Tag = 'div', className, children, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref as never}
      className={cx('tq-card', `tq-card--pad-${padding}`, ornament === 'corners' && 'tq-card--corners', className)}
      {...rest}
    >
      {ornament === 'corners' && (
        <>
          <CornerOrnament corner="start-start" />
          <CornerOrnament corner="start-end" />
          <CornerOrnament corner="end-start" />
          <CornerOrnament corner="end-end" />
        </>
      )}
      {children}
    </Tag>
  );
});
