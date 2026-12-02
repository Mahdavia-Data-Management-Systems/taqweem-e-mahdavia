import { forwardRef, useId, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { useTaqweem } from '../../provider/context';
import { cx } from '../../utils/cx';
import { mergeRefs } from '../../utils/mergeRefs';
import './Tabs.css';

export interface TabItem {
  id: string;
  /** Visible label, in the active language. */
  label: string;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'aria-label'> {
  tabs: TabItem[];
  /** `id` of the selected tab. */
  value: string;
  /** Called with the chosen tab's `id`. */
  onChange(id: string): void;
  /** The selected tab's content. Render the panel for `value`; Tabs does not keep other panels mounted. */
  children: ReactNode;
  /** Name of the tab set, in the active language. */
  'aria-label': string;
}

/** Tabs that switch between views of the same content. Arrow keys move and
 *  select, mirrored in right-to-left. */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { tabs, value, onChange, children, 'aria-label': ariaLabel, className, ...rest },
  ref,
) {
  const { dir } = useTaqweem();
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const selectedIndex = tabs.findIndex((t) => t.id === value);
  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    const step = event.key === forward ? 1 : event.key === backward ? -1 : 0;
    if (step === 0 || tabs.length === 0) return;
    event.preventDefault();
    const from = selectedIndex < 0 ? 0 : selectedIndex;
    const next = (from + step + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    rootRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <div ref={mergeRefs(ref, rootRef)} className={cx('tq-tabs', className)} {...rest}>
      <div role="tablist" aria-label={ariaLabel} className="tq-tabs__list" onKeyDown={handleKeyDown}>
        {tabs.map((tab, i) => {
          const selected = i === selectedIndex;
          return (
            <button
              key={tab.id}
              id={tabId(tab.id)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected || (selectedIndex < 0 && i === 0) ? 0 : -1}
              className={cx('tq-tabs__tab', selected && 'tq-tabs__tab--selected')}
              onClick={() => onChange(tab.id)}
            >
              <span className="tq-tabs__label">{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={selectedIndex >= 0 ? tabId(tabs[selectedIndex].id) : undefined}
        className="tq-tabs__panel"
      >
        {children}
      </div>
    </div>
  );
});
