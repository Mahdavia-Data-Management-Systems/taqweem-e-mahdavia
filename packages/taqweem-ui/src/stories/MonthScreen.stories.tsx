import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppBar } from '../components/AppBar';
import { BottomNav } from '../components/BottomNav';
import { EmptyState } from '../components/EmptyState';
import { EventCard } from '../components/EventCard';
import { EventList } from '../components/EventList';
import { IconButton } from '../components/IconButton';
import { MonthGrid } from '../components/MonthGrid';
import { MonthHeader } from '../components/MonthHeader';
import { MonthSwitcher } from '../components/MonthSwitcher';
import { PatternSurface } from '../components/PatternSurface';
import { Sheet } from '../components/Sheet';
import { TodayCard } from '../components/TodayCard';
import { HIJRI_MONTHS } from 'taqweem-core';
import { useTaqweem } from '../provider/context';
import type { Locale } from 'taqweem-core';
import { sampleEvents, sampleMonth } from './sample';
import './month-screen.css';

interface Copy {
  app: string; previous: string; next: string; events: string; era: string; moon: string;
  search: string; settings: string; close: string; none: string; nav: string;
  month: string; list: string; reminders: string;
}

const COPY: Record<Locale, Copy> = {
  en: {
    app: 'Taqweem', previous: 'Previous month', next: 'Next month', events: 'This month', era: 'AH',
    moon: 'Waxing gibbous', search: 'Search', settings: 'Settings', close: 'Close',
    none: 'No events on this day', nav: 'Main', month: 'Month', list: 'Events', reminders: 'Reminders',
  },
  ur: {
    app: 'تقویم', previous: 'پچھلا مہینہ', next: 'اگلا مہینہ', events: 'اس مہینے', era: 'ھ',
    moon: 'بڑھتا چاند', search: 'تلاش', settings: 'ترتیبات', close: 'بند کریں',
    none: 'اس دن کوئی تقریب نہیں', nav: 'مرکزی', month: 'مہینہ', list: 'تقریبات', reminders: 'یاد دہانی',
  },
  hi: {
    app: 'तक़वीम', previous: 'पिछला महीना', next: 'अगला महीना', events: 'इस महीने', era: 'हिजरी',
    moon: 'बढ़ता चाँद', search: 'खोजें', settings: 'सेटिंग', close: 'बंद करें',
    none: 'इस दिन कोई कार्यक्रम नहीं', nav: 'मुख्य', month: 'महीना', list: 'कार्यक्रम', reminders: 'रिमाइंडर',
  },
};

/** True from 960px wide. False while pre-rendering and on the first paint. */
function useWide(): boolean {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 960px)');
    const update = () => setWide(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return wide;
}

/** The reference composition: a whole month screen built only from Taqweem
 *  components, on a phone and on a desktop. A story, not an exported component. */
export function MonthScreen({ initialSheetOpen = false }: { initialSheetOpen?: boolean }) {
  const { locale, formatNumber } = useTaqweem();
  const copy = COPY[locale];
  const wide = useWide();
  const [month, setMonth] = useState(3);
  const [selected, setSelected] = useState<number | undefined>(12);
  const [sheetOpen, setSheetOpen] = useState(initialSheetOpen);
  const [tab, setTab] = useState('month');

  const days = sampleMonth(locale, month % 2 === 1 ? 30 : 29);
  const events = sampleEvents(locale);
  const monthName = HIJRI_MONTHS[locale][month - 1];
  const selectedEvents = selected ? events[selected] ?? [] : [];

  return (
    <div className="demo-shell">
      <div className="demo-shell__main">
        <AppBar
          title={copy.app}
          end={
            <>
              <IconButton icon="search" label={copy.search} />
              <IconButton icon="settings" label={copy.settings} />
            </>
          }
        />
        <MonthHeader month={month} year={1448} eraLabel={copy.era} />
        <PatternSurface>
          <div className="demo-shell__page">
            <div className="demo-shell__side">
              <MonthSwitcher
                month={month}
                year={1448}
                previousLabel={copy.previous}
                nextLabel={copy.next}
                onPrevious={() => setMonth((m) => (m === 1 ? 12 : m - 1))}
                onNext={() => setMonth((m) => (m === 12 ? 1 : m + 1))}
              />
              <MonthGrid
                days={days}
                firstWeekday={2}
                today={9}
                selectedDay={selected}
                density={wide ? 'comfortable' : 'compact'}
                onSelectDay={(day) => {
                  setSelected(day);
                  setSheetOpen(true);
                }}
                aria-label={`${monthName} ${formatNumber(1448)}`}
                getDayLabel={(day) =>
                  [`${formatNumber(day.hijriDay)} ${monthName}`, ...(day.events ?? []).map((e) => e.title)].join(', ')}
              />
            </div>
            <div className="demo-shell__side">
              <TodayCard
                day={9}
                month={month}
                year={1448}
                weekday={3}
                eraLabel={copy.era}
                gregorian={{ day: 22, month: 8, year: 2026 }}
                moonPhase="waxing-gibbous"
                moonLabel={copy.moon}
              />
              <EventList heading={copy.events}>
                {Object.entries(events).map(([day, list]) => (
                  <EventCard key={day} title={list[0].title} day={Number(day)} month={month} tone={list[0].tone} />
                ))}
              </EventList>
            </div>
          </div>
        </PatternSurface>
      </div>

      <BottomNav
        aria-label={copy.nav}
        value={tab}
        onChange={setTab}
        items={[
          { id: 'month', label: copy.month, icon: 'calendar' },
          { id: 'events', label: copy.list, icon: 'list' },
          { id: 'reminders', label: copy.reminders, icon: 'bell' },
          { id: 'settings', label: copy.settings, icon: 'settings' },
        ]}
      />

      <Sheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={`${formatNumber(selected ?? 1)} ${monthName}`}
        closeLabel={copy.close}
      >
        <EventList empty={<EmptyState title={copy.none} />}>
          {selectedEvents.map((e) => (
            <EventCard key={e.id} title={e.title} day={selected ?? 1} month={month} tone={e.tone} />
          ))}
        </EventList>
      </Sheet>
    </div>
  );
}

const meta: Meta<typeof MonthScreen> = {
  title: 'Screens/Month',
  component: MonthScreen,
  parameters: { layout: 'fullscreen', bleed: true },
};
export default meta;
type Story = StoryObj<typeof MonthScreen>;

/** Resize the window: a phone layout under 960px, a rail and two columns above. Tap a day to open its sheet. */
export const Default: Story = {};
export const DaySheetOpen: Story = { args: { initialSheetOpen: true } };
