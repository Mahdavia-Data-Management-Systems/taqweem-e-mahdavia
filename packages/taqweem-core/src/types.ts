export type Locale = 'en' | 'ur' | 'hi';
export type Direction = 'ltr' | 'rtl';
export type Theme = 'light' | 'dark';
export type ThemeSetting = Theme | 'system';
export type Numerals = 'latin' | 'native';
export type Tone = 'gold' | 'teal' | 'terracotta' | 'indigo' | 'rose';
/** 0 = Sunday … 6 = Saturday. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  tone?: Tone;
}

export interface CalendarDay {
  /** Day of the Hijri month, 1-30. */
  hijriDay: number;
  /** Day of the Gregorian month that falls on this Hijri day. */
  gregorianDay?: number;
  events?: CalendarEvent[];
}
