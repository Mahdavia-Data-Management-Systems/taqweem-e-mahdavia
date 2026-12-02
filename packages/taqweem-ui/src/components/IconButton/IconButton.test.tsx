import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { IconButton } from './IconButton';

describe('IconButton', () => {
  itFollowsTheConvention('IconButton', IconButton, { icon: 'bell', label: 'Reminders' }, 'tq-icon-button');

  it('takes its accessible name from label', () => {
    render(<IconButton icon="bell" label="Reminders" />);
    const button = screen.getByRole('button', { name: 'Reminders' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is ghost by default and can be filled', () => {
    render(<><IconButton icon="bell" label="a" /><IconButton icon="plus" label="b" variant="filled" /></>);
    expect(screen.getByRole('button', { name: 'a' })).toHaveClass('tq-icon-button--ghost');
    expect(screen.getByRole('button', { name: 'b' })).toHaveClass('tq-icon-button--filled');
  });

  it('calls onClick, and not when disabled', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<IconButton icon="close" label="Close" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(<IconButton icon="close" label="Close" onClick={onClick} disabled />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
