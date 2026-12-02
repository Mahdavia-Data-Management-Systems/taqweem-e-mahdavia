import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { Select } from './Select';

const noop = () => {};
const options = [
  { value: '1', label: 'Muharram' },
  { value: '2', label: 'Safar' },
  { value: '3', label: 'Rabiʻ al-Awwal' },
];

describe('Select', () => {
  itFollowsTheConvention('Select', Select, { label: 'Month', value: '1', onChange: noop, options }, 'tq-select');

  it('is a native select reachable by its label, showing the value', () => {
    render(<Select label="Month" value="2" onChange={noop} options={options} />);
    const select = screen.getByLabelText('Month');
    expect(select.tagName).toBe('SELECT');
    expect(select).toHaveValue('2');
    expect(screen.getAllByRole('option')).toHaveLength(3);
  });

  it('calls onChange with the chosen value', async () => {
    const onChange = vi.fn();
    render(<Select label="Month" value="1" onChange={onChange} options={options} />);
    await userEvent.selectOptions(screen.getByLabelText('Month'), 'Rabiʻ al-Awwal');
    expect(onChange).toHaveBeenCalledWith('3');
  });

  it('renders with no options', () => {
    render(<Select label="Month" value="" onChange={noop} options={[]} />);
    expect(screen.queryAllByRole('option')).toHaveLength(0);
  });
});
