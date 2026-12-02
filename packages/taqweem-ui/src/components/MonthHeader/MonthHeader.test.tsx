import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { MonthHeader } from './MonthHeader';

describe('MonthHeader', () => {
  itFollowsTheConvention('MonthHeader', MonthHeader, { month: 3, year: 1448 }, 'tq-month-header');

  it('shows the month name as a heading and the year, in English', () => {
    const { container } = render(<MonthHeader month={3} year={1448} />);
    expect(screen.getByRole('heading', { name: 'Rabiʻ al-Awwal' })).toBeInTheDocument();
    expect(container.querySelector('.tq-month-header__year')).toHaveTextContent(/^1448$/);
  });

  it('adds the era label to the year', () => {
    const { container } = render(<MonthHeader month={3} year={1448} eraLabel="AH" />);
    expect(container.querySelector('.tq-month-header__year')).toHaveTextContent('1448 AH');
  });

  it('uses the active language and its digits', () => {
    const { container } = render(
      <TaqweemProvider locale="hi" numerals="native" theme="light"><MonthHeader month={3} year={1448} /></TaqweemProvider>,
    );
    expect(screen.getByRole('heading', { name: 'रबी-उल-अव्वल' })).toBeInTheDocument();
    expect(container.querySelector('.tq-month-header__year')).toHaveTextContent('१४४८');
  });

  it('lets monthName override the built-in spelling', () => {
    render(<MonthHeader month={3} year={1448} monthName="Rabi-ul-Awwal" />);
    expect(screen.getByRole('heading', { name: 'Rabi-ul-Awwal' })).toBeInTheDocument();
  });

  it('shows the emblem and band of the theme: star and zigzag in light', () => {
    const { container } = render(<TaqweemProvider theme="light"><MonthHeader month={1} year={1448} /></TaqweemProvider>);
    expect(container.querySelector('.tq-emblem')).toHaveClass('tq-emblem--star');
    expect(container.querySelector('.tq-pattern-band')).toHaveClass('tq-pattern-band--zigzag');
  });

  it('shows the crescent and scallop in dark', () => {
    const { container } = render(<TaqweemProvider theme="dark"><MonthHeader month={1} year={1448} /></TaqweemProvider>);
    expect(container.querySelector('.tq-emblem')).toHaveClass('tq-emblem--crescent');
    expect(container.querySelector('.tq-pattern-band')).toHaveClass('tq-pattern-band--scallop');
  });

  it('can drop the emblem and the band', () => {
    const { container } = render(<MonthHeader month={1} year={1448} emblem={false} band={false} />);
    expect(container.querySelector('.tq-emblem')).toBeNull();
    expect(container.querySelector('.tq-pattern-band')).toBeNull();
  });

  it('renders actions and children', () => {
    render(
      <MonthHeader month={1} year={1448} actions={<button type="button">Today</button>}>
        <p>Below the title</p>
      </MonthHeader>,
    );
    expect(screen.getByRole('button', { name: 'Today' })).toBeInTheDocument();
    expect(screen.getByText('Below the title')).toBeInTheDocument();
  });
});
