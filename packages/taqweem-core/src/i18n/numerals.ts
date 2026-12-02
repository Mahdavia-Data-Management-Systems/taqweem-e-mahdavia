import type { Locale, Numerals } from '../types';

const NATIVE_DIGITS: Partial<Record<Locale, string>> = {
  ur: '۰۱۲۳۴۵۶۷۸۹',
  hi: '०१२३४५६७८९',
};

/** Prints a whole number in Latin digits, or in the language's own digits
 *  (Urdu ۰-۹, Hindi ०-९) when `numerals` is `native`. English is always Latin. */
export function formatNumber(n: number, locale: Locale, numerals: Numerals): string {
  const latin = String(Math.trunc(n));
  const digits = numerals === 'native' ? NATIVE_DIGITS[locale] : undefined;
  if (!digits) return latin;
  return latin.replace(/\d/g, (d) => digits[Number(d)]);
}
