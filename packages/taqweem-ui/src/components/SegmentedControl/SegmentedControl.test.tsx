import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { SegmentedControl } from './SegmentedControl';

const noop = () => {};
const options = [
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
  { value: 'list', label: 'List' },
];

describe('SegmentedControl', () => {
  itFollowsTheConvention(
    'SegmentedControl', SegmentedControl, { value: 'month', onChange: noop, options, 'aria-label': 'View' }, 'tq-segmented-control',
  );

  it('is a named radio group with one option checked', () => {
    render(<SegmentedControl value="year" onChange={noop} options={options} aria-label="View" />);
    expect(screen.getByRole('radiogroup', { name: 'View' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Year' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'Month' })).toHaveAttribute('aria-checked', 'false');
  });

  it('puts only the checked option in the tab order', () => {
    render(<SegmentedControl value="year" onChange={noop} options={options} aria-label="View" />);
    expect(screen.getByRole('radio', { name: 'Year' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('radio', { name: 'Month' })).toHaveAttribute('tabindex', '-1');
  });

  it('calls onChange when an option is clicked', async () => {
    const onChange = vi.fn();
    render(<SegmentedControl value="month" onChange={onChange} options={options} aria-label="View" />);
    await userEvent.click(screen.getByRole('radio', { name: 'List' }));
    expect(onChange).toHaveBeenCalledWith('list');
  });

  it('moves and selects with the arrow keys, wrapping at the ends', async () => {
    const onChange = vi.fn();
    render(<SegmentedControl value="month" onChange={onChange} options={options} aria-label="View" />);
    screen.getByRole('radio', { name: 'Month' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith('year');
    await userEvent.keyboard('{ArrowLeft}');
    // value is still "month" (the parent did not update it), so left from the first wraps to the last.
    expect(onChange).toHaveBeenLastCalledWith('list');
  });

  it('reverses the arrow keys in right-to-left', async () => {
    const onChange = vi.fn();
    render(
      <TaqweemProvider locale="ur" theme="light">
        <SegmentedControl value="month" onChange={onChange} options={options} aria-label="View" />
      </TaqweemProvider>,
    );
    screen.getByRole('radio', { name: 'Month' }).focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(onChange).toHaveBeenLastCalledWith('year');
  });

  it('marks an option with its own language when given', () => {
    render(
      <SegmentedControl
        value="en" onChange={noop} aria-label="Language"
        options={[{ value: 'en', label: 'English', lang: 'en' }, { value: 'ur', label: 'اردو', lang: 'ur' }]}
      />,
    );
    expect(screen.getByText('اردو').closest('[lang]')).toHaveAttribute('lang', 'ur');
  });
});
