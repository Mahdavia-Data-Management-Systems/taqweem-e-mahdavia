import { render } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { HijriDate } from './HijriDate';

const hijri = (c: HTMLElement) => c.querySelector('.tq-hijri-date__hijri')!;
const gregorian = (c: HTMLElement) => c.querySelector('.tq-hijri-date__gregorian');

describe('HijriDate', () => {
  itFollowsTheConvention('HijriDate', HijriDate, { day: 12, month: 3, year: 1448 }, 'tq-hijri-date');

  it('prints day, month name and year in English', () => {
    const { container } = render(<HijriDate day={12} month={3} year={1448} />);
    expect(hijri(container)).toHaveTextContent(/^12 Rabiʻ al-Awwal 1448$/);
  });

  it('adds the era label when given', () => {
    const { container } = render(<HijriDate day={12} month={3} year={1448} eraLabel="AH" />);
    expect(hijri(container)).toHaveTextContent(/^12 Rabiʻ al-Awwal 1448 AH$/);
  });

  it('prints in Urdu with Urdu digits when numerals are native', () => {
    const { container } = render(
      <TaqweemProvider locale="ur" numerals="native" theme="light">
        <HijriDate day={12} month={3} year={1448} />
      </TaqweemProvider>,
    );
    expect(hijri(container)).toHaveTextContent('۱۲ ربیع الاوّل ۱۴۴۸');
  });

  it('prints in Hindi with Latin digits by default', () => {
    const { container } = render(
      <TaqweemProvider locale="hi" theme="light"><HijriDate day={1} month={9} year={1448} /></TaqweemProvider>,
    );
    expect(hijri(container)).toHaveTextContent('1 रमज़ान 1448');
  });

  it('shows the Gregorian date beside it when given', () => {
    const { container } = render(
      <HijriDate day={12} month={3} year={1448} gregorian={{ day: 25, month: 8, year: 2026 }} />,
    );
    expect(gregorian(container)).toHaveTextContent('25 August 2026');
  });

  it('shows no Gregorian element when none is given', () => {
    const { container } = render(<HijriDate day={12} month={3} year={1448} />);
    expect(gregorian(container)).toBeNull();
  });

  it('lets monthName override the built-in spelling', () => {
    const { container } = render(<HijriDate day={12} month={3} year={1448} monthName="Rabi-ul-Awwal" />);
    expect(hijri(container)).toHaveTextContent('12 Rabi-ul-Awwal 1448');
  });

  it('is inline by default and can be stacked', () => {
    const { container } = render(
      <><HijriDate day={1} month={1} year={1448} /><HijriDate day={1} month={1} year={1448} layout="stacked" /></>,
    );
    const [a, b] = container.querySelectorAll('.tq-hijri-date');
    expect(a).toHaveClass('tq-hijri-date--inline');
    expect(b).toHaveClass('tq-hijri-date--stacked');
  });

  it('does not throw for a month outside 1 to 12, and prints the number instead', () => {
    const { container } = render(<HijriDate day={1} month={13} year={1448} />);
    expect(hijri(container)).toHaveTextContent('1 13 1448');
  });
});
