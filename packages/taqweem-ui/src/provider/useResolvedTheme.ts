import { useSyncExternalStore } from 'react';
import type { Theme, ThemeSetting } from 'taqweem-core';

const QUERY = '(prefers-color-scheme: dark)';

function subscribe(onChange: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return () => {};
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function systemIsDark(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(QUERY).matches
    : false;
}

/** Turns `system` into `light` or `dark` and follows changes. During
 *  pre-rendering (no browser) `system` is `light`. */
export function useResolvedTheme(setting: ThemeSetting): Theme {
  const dark = useSyncExternalStore(subscribe, systemIsDark, () => false);
  if (setting !== 'system') return setting;
  return dark ? 'dark' : 'light';
}
