import { createContext, useContext } from 'react';
import { directionOf, formatNumber } from 'taqweem-core';
import type { Direction, Locale, Numerals, Theme } from 'taqweem-core';

export interface TaqweemOrnament {
  edge: 'zigzag' | 'scallop';
  emblem: 'star' | 'crescent';
}

export interface TaqweemContextValue {
  locale: Locale;
  dir: Direction;
  theme: Theme;
  numerals: Numerals;
  /** The ornament each theme uses by default. */
  ornament: TaqweemOrnament;
  /** Prints a number in the active language's digits, honouring `numerals`. */
  formatNumber(n: number): string;
}

export function ornamentFor(theme: Theme): TaqweemOrnament {
  return theme === 'dark' ? { edge: 'scallop', emblem: 'crescent' } : { edge: 'zigzag', emblem: 'star' };
}

export function createContextValue(locale: Locale, theme: Theme, numerals: Numerals): TaqweemContextValue {
  return {
    locale,
    dir: directionOf(locale),
    theme,
    numerals,
    ornament: ornamentFor(theme),
    formatNumber: (n) => formatNumber(n, locale, numerals),
  };
}

const DEFAULT_VALUE = createContextValue('en', 'light', 'latin');

export const TaqweemContext = createContext<TaqweemContextValue>(DEFAULT_VALUE);

/** Reads the active language, direction, theme and numerals. Without a
 *  TaqweemProvider above, it returns English, left to right, light, Latin digits. */
export function useTaqweem(): TaqweemContextValue {
  return useContext(TaqweemContext);
}
