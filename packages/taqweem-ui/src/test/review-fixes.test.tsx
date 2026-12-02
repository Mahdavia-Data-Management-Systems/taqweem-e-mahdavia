import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EventCard } from '../components/EventCard';
import { HijriDate } from '../components/HijriDate';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { MonthGrid } from '../components/MonthGrid';
import { SearchField } from '../components/SearchField';
import { SegmentedControl } from '../components/SegmentedControl';
import { ThemeToggle } from '../components/ThemeToggle';
import { Toast } from '../components/Toast';
import { TodayCard } from '../components/TodayCard';
import { WeekdayRow } from '../components/WeekdayRow';
import type { CalendarDay } from 'taqweem-core';

/* Tests for the findings of the final whole-project review. */

const noop = () => {};
const month = (n: number): CalendarDay[] =>
  Array.from({ length: n }, (_, i) => ({ hijriDay: i + 1, gregorianDay: i + 14 }));

function componentCss(): Array<{ file: string; css: string }> {
  const dir = join(process.cwd(), 'src/components');
  return readdirSync(dir)
    .filter((n) => statSync(join(dir, n)).isDirectory())
    .flatMap((n) => readdirSync(join(dir, n)).filter((f) => f.endsWith('.css')).map((f) => join(dir, n, f)))
    .map((file) => ({ file, css: readFileSync(file, 'utf8') }));
}

describe('styling without a provider', () => {
  it('no component stylesheet depends on the data-theme attribute, which only the provider sets', () => {
    const offenders = componentCss().filter(({ css }) => css.includes('[data-theme')).map(({ file }) => file);
    expect(offenders).toEqual([]);
  });

  it('gives every tq- element border-box sizing, inside the root or not', () => {
    const base = readFileSync(join(process.cwd(), 'src/styles/base.css'), 'utf8');
    expect(base).toMatch(/\[class\^="tq-"\],\s*\[class\*=" tq-"\]\s*\{[^}]*box-sizing:\s*border-box/);
  });
});

describe('touch targets', () => {
  it('makes each segmented option a full 44px target', () => {
    const css = readFileSync(join(process.cwd(), 'src/components/SegmentedControl/SegmentedControl.css'), 'utf8');
    const option = css.match(/\.tq-segmented-control__option\s*\{([^}]*)\}/)![1];
    expect(option).toMatch(/min-block-size:\s*var\(--tq-target\);/);
  });
});

describe('MonthGrid day names', () => {
  it('names each day button with getDayLabel', () => {
    render(
      <MonthGrid
        days={month(30)}
        firstWeekday={2}
        aria-label="Rabiʻ al-Awwal 1448"
        getDayLabel={(day) => `${day.hijriDay} Rabiʻ al-Awwal 1448`}
      />,
    );
    expect(screen.getByRole('button', { name: '12 Rabiʻ al-Awwal 1448' })).toBeInTheDocument();
  });

  it('passes weekday labels and format to its weekday row', () => {
    const a = render(
      <MonthGrid days={month(30)} firstWeekday={2} aria-label="m" weekdayLabels={['S', 'M', 'T', 'W', 'T', 'F', 'S']} />,
    );
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['S', 'M', 'T', 'W', 'T', 'F', 'S']);
    a.unmount();
    render(<MonthGrid days={month(30)} firstWeekday={2} aria-label="m" weekdayFormat="long" />);
    expect(screen.getAllByRole('columnheader')[0]).toHaveTextContent('Sunday');
  });
});

describe('overriding built-in names', () => {
  it('WeekdayRow does not speak a built-in name over custom labels', () => {
    render(<WeekdayRow labels={['Itwar', 'Peer', 'Mangal', 'Budh', 'Jumerat', 'Juma', 'Hafta']} />);
    expect(screen.getByRole('columnheader', { name: 'Juma' })).toBeInTheDocument();
    expect(screen.queryByRole('columnheader', { name: 'Friday' })).toBeNull();
  });

  it('WeekdayRow speaks longLabels when given with custom labels', () => {
    render(
      <WeekdayRow
        labels={['S', 'M', 'T', 'W', 'T', 'F', 'S']}
        longLabels={['Itwar', 'Peer', 'Mangal', 'Budh', 'Jumerat', 'Juma', 'Hafta']}
      />,
    );
    expect(screen.getByRole('columnheader', { name: 'Juma' })).toHaveTextContent('F');
  });

  it('HijriDate takes a Gregorian month name', () => {
    const { container } = render(
      <HijriDate day={12} month={3} year={1448} gregorian={{ day: 25, month: 8, year: 2026 }} gregorianMonthName="Agast" />,
    );
    expect(container.querySelector('.tq-hijri-date__gregorian')).toHaveTextContent('25 Agast 2026');
  });

  it('EventCard takes a month name for the spoken date', () => {
    const { container } = render(<EventCard title="Milad" day={12} month={3} monthName="Rabi-ul-Awwal" />);
    expect(container.querySelector('.tq-visually-hidden')).toHaveTextContent('12 Rabi-ul-Awwal');
  });

  it('TodayCard takes weekday, month and Gregorian month names', () => {
    const { container } = render(
      <TodayCard
        day={9} month={3} year={1448} weekday={3}
        weekdayName="Budh" monthName="Rabi-ul-Awwal"
        gregorian={{ day: 22, month: 8, year: 2026 }} gregorianMonthName="Agast"
      />,
    );
    expect(container.querySelector('.tq-today-card__weekday')).toHaveTextContent('Budh');
    expect(container.querySelector('.tq-hijri-date__hijri')).toHaveTextContent('9 Rabi-ul-Awwal 1448');
    expect(container.querySelector('.tq-hijri-date__gregorian')).toHaveTextContent('22 Agast 2026');
  });
});

describe('consumer handlers do not replace built-in behaviour', () => {
  const options = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }];

  it('SegmentedControl still moves with arrows when given onKeyDown, and calls it', async () => {
    const onChange = vi.fn();
    const onKeyDown = vi.fn();
    render(<SegmentedControl value="a" onChange={onChange} options={options} aria-label="x" onKeyDown={onKeyDown} />);
    screen.getByRole('radio', { name: 'A' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('b');
  });

  it('LanguageSwitcher still moves with arrows when given onKeyDown', async () => {
    const onChange = vi.fn();
    render(<LanguageSwitcher value="en" onChange={onChange} aria-label="Language" onKeyDown={noop} />);
    screen.getByRole('radio', { name: 'English' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenCalledWith('ur');
  });

  it('ThemeToggle still toggles when given onClick, and calls it', async () => {
    const onChange = vi.fn();
    const onClick = vi.fn();
    render(<ThemeToggle value="light" onChange={onChange} lightLabel="Light" darkLabel="Dark" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('dark');
  });
});

describe('icon-only buttons are never unnamed', () => {
  it('Toast shows no dismiss button until it has a name for it', () => {
    render(<Toast message="x" onDismiss={noop} />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('SearchField shows no clear button until it has a name for it', () => {
    render(<SearchField label="Search" value="milad" onChange={noop} onClear={noop} />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
