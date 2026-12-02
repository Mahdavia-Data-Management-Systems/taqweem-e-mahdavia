import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { MonthSwitcher } from './MonthSwitcher';

const base = {
  month: 3, year: 1448, onPrevious: () => {}, onNext: () => {},
  previousLabel: 'Previous month', nextLabel: 'Next month',
};

describe('MonthSwitcher', () => {
  itFollowsTheConvention('MonthSwitcher', MonthSwitcher, base, 'tq-month-switcher');

  it('shows the month and year between two named buttons', () => {
    const { container } = render(<MonthSwitcher {...base} />);
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next month' })).toBeInTheDocument();
    expect(container.querySelector('.tq-month-switcher__title')).toHaveTextContent('Rabiʻ al-Awwal 1448');
  });

  it('calls the handlers', async () => {
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    render(<MonthSwitcher {...base} onPrevious={onPrevious} onNext={onNext} />);
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }));
    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(onPrevious).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('makes the title a button only when onTitleClick is given', async () => {
    const plain = render(<MonthSwitcher {...base} />);
    expect(screen.getAllByRole('button')).toHaveLength(2);
    plain.unmount();
    const onTitleClick = vi.fn();
    render(<MonthSwitcher {...base} onTitleClick={onTitleClick} />);
    await userEvent.click(screen.getByRole('button', { name: /Rabiʻ al-Awwal 1448/ }));
    expect(onTitleClick).toHaveBeenCalledTimes(1);
  });

  it('uses the active language and digits for the title', () => {
    const { container } = render(
      <TaqweemProvider locale="ur" numerals="native" theme="light"><MonthSwitcher {...base} /></TaqweemProvider>,
    );
    expect(container.querySelector('.tq-month-switcher__title')).toHaveTextContent('ربیع الاوّل ۱۴۴۸');
  });

  it('lets monthName override the built-in spelling', () => {
    const { container } = render(<MonthSwitcher {...base} monthName="Rabi-ul-Awwal" />);
    expect(container.querySelector('.tq-month-switcher__title')).toHaveTextContent('Rabi-ul-Awwal 1448');
  });

  it('puts previous first with a chevron that mirrors in right-to-left', () => {
    render(<TaqweemProvider locale="ur" theme="light"><MonthSwitcher {...base} /></TaqweemProvider>);
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toHaveAccessibleName('Previous month');
    expect(buttons[0].querySelector('svg')).toHaveClass('tq-icon--flip');
  });
});
