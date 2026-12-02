import type { Direction, Locale } from '../types';

type Names = Record<Locale, readonly string[]>;

/** Hijri months, index 0 = Muharram. */
export const HIJRI_MONTHS: Names = {
  en: [
    'Muharram', 'Safar', 'Rabiʻ al-Awwal', 'Rabiʻ al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah',
    'Rajab', 'Shaʻban', 'Ramadan', 'Shawwal', 'Dhu al-Qaʻdah', 'Dhu al-Hijjah',
  ],
  ur: [
    'محرم', 'صفر', 'ربیع الاوّل', 'ربیع الثانی', 'جمادی الاولیٰ', 'جمادی الاخریٰ',
    'رجب', 'شعبان', 'رمضان', 'شوّال', 'ذوالقعدہ', 'ذوالحجہ',
  ],
  hi: [
    'मुहर्रम', 'सफ़र', 'रबी-उल-अव्वल', 'रबी-उस-सानी', 'जमादी-उल-अव्वल', 'जमादी-उस-सानी',
    'रजब', 'शाबान', 'रमज़ान', 'शव्वाल', 'ज़ुल-क़ादा', 'ज़ुल-हिज्जा',
  ],
};

/** Gregorian months, index 0 = January. */
export const GREGORIAN_MONTHS: Names = {
  en: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
  ur: [
    'جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون',
    'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر',
  ],
  hi: [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
  ],
};

/** Weekdays, index 0 = Sunday. */
export const WEEKDAYS: Names = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ur: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
  hi: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
};

/** Short weekdays, index 0 = Sunday. Urdu has no settled abbreviations, so it uses the full names. */
export const WEEKDAYS_SHORT: Names = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  ur: WEEKDAYS.ur,
  hi: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
};

export function directionOf(locale: Locale): Direction {
  return locale === 'ur' ? 'rtl' : 'ltr';
}
