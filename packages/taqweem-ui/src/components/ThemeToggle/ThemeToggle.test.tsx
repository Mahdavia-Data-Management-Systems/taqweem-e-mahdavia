import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { ThemeToggle } from './ThemeToggle';

const noop = () => {};
const labels = { lightLabel: 'Switch to light theme', darkLabel: 'Switch to dark theme' };

describe('ThemeToggle', () => {
  itFollowsTheConvention('ThemeToggle', ThemeToggle, { value: 'light', onChange: noop, ...labels }, 'tq-theme-toggle');

  it('in light, is named for switching to dark and shows the moon', () => {
    render(<ThemeToggle value="light" onChange={noop} {...labels} />);
    const button = screen.getByRole('button', { name: 'Switch to dark theme' });
    expect(button).toHaveClass('tq-theme-toggle--to-dark');
  });

  it('in dark, is named for switching to light and shows the sun', () => {
    render(<ThemeToggle value="dark" onChange={noop} {...labels} />);
    const button = screen.getByRole('button', { name: 'Switch to light theme' });
    expect(button).toHaveClass('tq-theme-toggle--to-light');
  });

  it('asks for the other theme when pressed', async () => {
    const onChange = vi.fn();
    const { rerender } = render(<ThemeToggle value="light" onChange={onChange} {...labels} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onChange).toHaveBeenLastCalledWith('dark');
    rerender(<ThemeToggle value="dark" onChange={onChange} {...labels} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onChange).toHaveBeenLastCalledWith('light');
  });
});
