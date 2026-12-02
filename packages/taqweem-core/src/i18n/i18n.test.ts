import { formatNumber } from './numerals';
import { GREGORIAN_MONTHS, HIJRI_MONTHS, WEEKDAYS, WEEKDAYS_SHORT, directionOf } from './names';

describe('formatNumber', () => {
  it('uses Urdu digits for Urdu with native numerals', () => {
    expect(formatNumber(1448, 'ur', 'native')).toBe('۱۴۴۸');
  });
  it('uses Devanagari digits for Hindi with native numerals', () => {
    expect(formatNumber(1448, 'hi', 'native')).toBe('१४४८');
  });
  it('keeps Latin digits when numerals are latin', () => {
    expect(formatNumber(1448, 'ur', 'latin')).toBe('1448');
    expect(formatNumber(1448, 'hi', 'latin')).toBe('1448');
  });
  it('keeps Latin digits for English even when native is asked for', () => {
    expect(formatNumber(12, 'en', 'native')).toBe('12');
  });
  it('formats zero and keeps a minus sign', () => {
    expect(formatNumber(0, 'ur', 'native')).toBe('۰');
    expect(formatNumber(-5, 'hi', 'native')).toBe('-५');
  });
});

describe('names', () => {
  it.each(['en', 'ur', 'hi'] as const)('has complete lists for %s', (l) => {
    expect(HIJRI_MONTHS[l]).toHaveLength(12);
    expect(GREGORIAN_MONTHS[l]).toHaveLength(12);
    expect(WEEKDAYS[l]).toHaveLength(7);
    expect(WEEKDAYS_SHORT[l]).toHaveLength(7);
    for (const name of [...HIJRI_MONTHS[l], ...GREGORIAN_MONTHS[l], ...WEEKDAYS[l], ...WEEKDAYS_SHORT[l]]) {
      expect(name.trim()).not.toBe('');
    }
  });
  it('uses the approved spellings', () => {
    expect(HIJRI_MONTHS.en[2]).toBe('Rabiʻ al-Awwal');
    expect(HIJRI_MONTHS.ur[2]).toBe('ربیع الاوّل');
    expect(HIJRI_MONTHS.hi[2]).toBe('रबी-उल-अव्वल');
    expect(HIJRI_MONTHS.ur[8]).toBe('رمضان');
    expect(WEEKDAYS_SHORT.en[0]).toBe('Sun');
    expect(WEEKDAYS.ur[5]).toBe('جمعہ');
    expect(WEEKDAYS_SHORT.hi[5]).toBe('शुक्र');
    expect(GREGORIAN_MONTHS.en[7]).toBe('August');
  });
  it('knows which languages run right to left', () => {
    expect(directionOf('ur')).toBe('rtl');
    expect(directionOf('en')).toBe('ltr');
    expect(directionOf('hi')).toBe('ltr');
  });
});
