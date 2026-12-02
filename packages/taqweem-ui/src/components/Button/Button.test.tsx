import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { Button } from './Button';

describe('Button', () => {
  itFollowsTheConvention('Button', Button, { children: 'Save' }, 'tq-button');

  it('is a button of type button, so it never submits a form by accident', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button');
  });

  it('can be a submit button', () => {
    render(<Button type="submit">Save</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('is primary and medium by default', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button')).toHaveClass('tq-button--primary', 'tq-button--md');
  });

  it.each(['primary', 'secondary', 'ghost'] as const)('applies the %s variant', (variant) => {
    render(<Button variant={variant}>x</Button>);
    expect(screen.getByRole('button')).toHaveClass(`tq-button--${variant}`);
  });

  it('applies size and full width', () => {
    render(<Button size="lg" fullWidth>x</Button>);
    expect(screen.getByRole('button')).toHaveClass('tq-button--lg', 'tq-button--full');
  });

  it('calls onClick when pressed', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('shows decorative icons before and after the label without changing its name', () => {
    const { container } = render(<Button startIcon="calendar" endIcon="chevron-end">Go to date</Button>);
    expect(container.querySelectorAll('svg')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Go to date' })).toBeInTheDocument();
  });
});
