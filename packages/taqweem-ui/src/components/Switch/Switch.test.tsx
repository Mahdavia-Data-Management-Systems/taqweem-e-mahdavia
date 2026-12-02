import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { Switch } from './Switch';

const noop = () => {};

describe('Switch', () => {
  itFollowsTheConvention('Switch', Switch, { checked: false, onChange: noop, label: 'Reminders' }, 'tq-switch');

  it('is a switch named by its label, reporting its state', () => {
    const { rerender } = render(<Switch checked={false} onChange={noop} label="Reminders" />);
    expect(screen.getByRole('switch', { name: 'Reminders' })).toHaveAttribute('aria-checked', 'false');
    rerender(<Switch checked onChange={noop} label="Reminders" />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('asks for the opposite state when clicked', async () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="Reminders" />);
    await userEvent.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('asks to turn off when it is on', async () => {
    const onChange = vi.fn();
    render(<Switch checked onChange={onChange} label="Reminders" />);
    await userEvent.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it('toggles with the Space key', async () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="Reminders" />);
    screen.getByRole('switch').focus();
    await userEvent.keyboard(' ');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('toggles when its visible label is clicked', async () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="Reminders" />);
    await userEvent.click(screen.getByText('Reminders'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('does nothing when disabled', async () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="Reminders" disabled />);
    await userEvent.click(screen.getByRole('switch'));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('switch')).toBeDisabled();
  });
});
