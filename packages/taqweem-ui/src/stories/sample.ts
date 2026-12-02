import type { CalendarDay, CalendarEvent, Locale } from 'taqweem-core';

/* Sample content for stories only. The dates are placeholders for layout,
   not a statement of when any month falls. */

export const SAMPLE_EVENT_TITLES: Record<Locale, string[]> = {
  en: ['Milad-un-Nabi ﷺ', 'Evening gathering', 'Day of remembrance', 'Voluntary fast', 'Charity drive'],
  ur: ['عید میلاد النبی ﷺ', 'شام کی محفل', 'یومِ یاد', 'نفلی روزہ', 'صدقہ و خیرات'],
  hi: ['ईद मीलाद-उन-नबी ﷺ', 'शाम की महफ़िल', 'याद का दिन', 'नफ़्ली रोज़ा', 'सदक़ा और ख़ैरात'],
};

export function sampleEvents(locale: Locale): Record<number, CalendarEvent[]> {
  const t = SAMPLE_EVENT_TITLES[locale];
  return {
    12: [
      { id: 'milad', title: t[0], tone: 'gold' },
      { id: 'gathering', title: t[1], tone: 'teal' },
    ],
    17: [{ id: 'remembrance', title: t[2], tone: 'rose' }],
    27: [
      { id: 'fast', title: t[3], tone: 'indigo' },
      { id: 'charity', title: t[4], tone: 'terracotta' },
      { id: 'gathering-2', title: t[1], tone: 'teal' },
      { id: 'remembrance-2', title: t[2], tone: 'rose' },
    ],
  };
}

/** A sample month: `length` days, Gregorian days counting up from 14. */
export function sampleMonth(locale: Locale, length = 30): CalendarDay[] {
  const events = sampleEvents(locale);
  return Array.from({ length }, (_, i) => ({
    hijriDay: i + 1,
    gregorianDay: ((14 + i - 1) % 31) + 1,
    events: events[i + 1],
  }));
}
