import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { Toast } from './Toast';

describe('Toast', () => {
  itFollowsTheConvention('Toast', Toast, { message: 'Reminder set' }, 'tq-toast');

  it('is a status message, neutral by default', () => {
    render(<Toast message="Reminder set" />);
    const toast = screen.getByRole('status');
    expect(toast).toHaveTextContent('Reminder set');
    expect(toast).toHaveClass('tq-toast--neutral');
  });

  it.each(['neutral', 'success', 'warning'] as const)('applies the %s tone', (tone) => {
    render(<Toast message="x" tone={tone} />);
    expect(screen.getByRole('status')).toHaveClass(`tq-toast--${tone}`);
  });

  it('shows an action that calls its handler', async () => {
    const onClick = vi.fn();
    render(<Toast message="Reminder removed" action={{ label: 'Undo', onClick }} />);
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('shows a dismiss button only when onDismiss is given', async () => {
    const plain = render(<Toast message="x" />);
    expect(screen.queryByRole('button')).toBeNull();
    plain.unmount();
    const onDismiss = vi.fn();
    render(<Toast message="x" onDismiss={onDismiss} dismissLabel="Dismiss" />);
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
