import { useMemo, type ReactNode } from 'react';
import type { Locale, Numerals, ThemeSetting } from 'taqweem-core';
import { TaqweemContext, createContextValue } from './context';
import { useResolvedTheme } from './useResolvedTheme';

export interface TaqweemProviderProps {
  /** Interface language. Urdu switches the whole tree to right-to-left. Default `en`. */
  locale?: Locale;
  /** `light` (Tile Garden), `dark` (Night of the Crescent) or `system`. Default `system`. */
  theme?: ThemeSetting;
  /** `latin` digits (default) or the language's own (۱۲۳, १२३). */
  numerals?: Numerals;
  className?: string;
  children: ReactNode;
}

/** Root wrapper for every Taqweem screen. It carries the tokens, fonts,
 *  language and direction; components outside it are unstyled. */
export function TaqweemProvider({
  locale = 'en',
  theme = 'system',
  numerals = 'latin',
  className,
  children,
}: TaqweemProviderProps) {
  const resolved = useResolvedTheme(theme);
  const value = useMemo(() => createContextValue(locale, resolved, numerals), [locale, resolved, numerals]);
  return (
    <TaqweemContext.Provider value={value}>
      <div
        className={className ? `tq-root ${className}` : 'tq-root'}
        lang={locale}
        dir={value.dir}
        data-theme={resolved}
      >
        {children}
      </div>
    </TaqweemContext.Provider>
  );
}
