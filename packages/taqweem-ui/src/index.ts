import './styles/tokens.css';
import './styles/base.css';

export type {
  CalendarDay, CalendarEvent, Direction, Locale, Numerals, Theme, ThemeSetting, Tone, Weekday,
} from 'taqweem-core';
export {
  GREGORIAN_MONTHS, HIJRI_MONTHS, WEEKDAYS, WEEKDAYS_SHORT, directionOf, formatNumber,
} from 'taqweem-core';
export { TaqweemProvider } from './provider/TaqweemProvider';
export type { TaqweemProviderProps } from './provider/TaqweemProvider';
export { useTaqweem } from './provider/context';
export type { TaqweemContextValue, TaqweemOrnament } from './provider/context';

export * from './components';
