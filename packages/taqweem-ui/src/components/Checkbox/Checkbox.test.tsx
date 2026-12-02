import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { Checkbox } from './Checkbox';

const noop = () => {};

describe('Checkbox', () => {
  itFollowsTheConvention('Checkbox', Checkbox, { checked: false, onChange: noop, label: 'Show Gregorian dates' }, 'tq-checkbox');

  it('is a native checkbox reachable by its label', () => {
    render(<Checkbox checked={false} onChange={noop} label="Show Gregorian dates" />);
    const box = screen.getByRole('checkbox', { name: 'Show Gregorian dates' });
    expect(box.tagName).toBe('INPUT');
    expect(box).not.toBeChecked();
  });

  it('reflects the checked state', () => {
    render(<Checkbox checked onChange={noop} label="x" />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('asks for the opposite state when clicked', async () => {
    const onChange = vi.fn();
    render(<Checkbox checked={false} onChange={onChange} label="x" />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('toggles when its label text is clicked', async () => {
    const onChange = vi.fn();
    render(<Checkbox checked onChange={onChange} label="Show Gregorian dates" />);
    await userEvent.click(screen.getByText('Show Gregorian dates'));
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it('does nothing when disabled', async () => {
    const onChange = vi.fn();
    render(<Checkbox checked={false} onChange={onChange} label="x" disabled />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onChange).not.toHaveBeenCalled();
  });
});
