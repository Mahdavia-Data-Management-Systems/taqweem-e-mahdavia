import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { WeekdayRow } from './WeekdayRow';

const headers = () => screen.getAllByRole('columnheader').map((h) => h.textContent);

describe('WeekdayRow', () => {
  itFollowsTheConvention('WeekdayRow', WeekdayRow, {}, 'tq-weekday-row');

  it('is a row of seven column headers starting on Sunday', () => {
    render(<WeekdayRow />);
    expect(screen.getByRole('row')).toBeInTheDocument();
    expect(headers()).toEqual(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
  });

  it('starts on the chosen weekday', () => {
    render(<WeekdayRow weekStartsOn={1} />);
    expect(headers()).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
  });

  it('can start on Saturday', () => {
    render(<WeekdayRow weekStartsOn={6} />);
    expect(headers()[0]).toBe('Sat');
    expect(headers()[6]).toBe('Fri');
  });

  it('uses long names when asked', () => {
    render(<WeekdayRow format="long" />);
    expect(headers()[0]).toBe('Sunday');
  });

  it('uses the active language', () => {
    render(<TaqweemProvider locale="ur" theme="light"><WeekdayRow /></TaqweemProvider>);
    expect(headers()[0]).toBe('اتوار');
  });

  it('uses Hindi short names', () => {
    render(<TaqweemProvider locale="hi" theme="light"><WeekdayRow /></TaqweemProvider>);
    expect(headers()).toEqual(['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि']);
  });

  it('lets labels override the names, given Sunday first', () => {
    render(<WeekdayRow labels={['S', 'M', 'T', 'W', 'T', 'F', 'S']} weekStartsOn={1} />);
    expect(headers()).toEqual(['M', 'T', 'W', 'T', 'F', 'S', 'S']);
  });

  it('gives short names their full name for screen readers', () => {
    render(<WeekdayRow />);
    expect(screen.getByRole('columnheader', { name: 'Friday' })).toHaveTextContent('Fri');
  });

  it('marks Friday by default, wherever it falls', () => {
    render(<WeekdayRow weekStartsOn={6} />);
    const marked = screen.getAllByRole('columnheader').filter((h) => h.classList.contains('tq-weekday-row__day--friday'));
    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Fri');
  });

  it('does not mark Friday when highlightFriday is off', () => {
    const { container } = render(<WeekdayRow highlightFriday={false} />);
    expect(container.querySelector('.tq-weekday-row__day--friday')).toBeNull();
  });
});
