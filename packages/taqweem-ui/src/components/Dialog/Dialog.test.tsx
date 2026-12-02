import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { Dialog } from './Dialog';

const noop = () => {};
const base = { open: true, onClose: noop, title: 'Go to date', closeLabel: 'Close' };

function Harness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Open</button>
      <Dialog
        {...base}
        open={open}
        onClose={() => setOpen(false)}
        actions={<><button type="button">Cancel</button><button type="button">Go</button></>}
      >
        <input aria-label="Year" />
      </Dialog>
    </>
  );
}

describe('Dialog', () => {
  itFollowsTheConvention('Dialog', Dialog, { ...base, children: 'x' }, 'tq-dialog', (c) => c.querySelector('.tq-dialog'));

  it('renders nothing when closed', () => {
    const { container } = render(<Dialog {...base} open={false}>content</Dialog>);
    expect(container).toBeEmptyDOMElement();
  });

  it('is a modal dialog named by its title, with its content and actions', () => {
    render(<Dialog {...base} actions={<button type="button">Go</button>}><p>content</p></Dialog>);
    const dialog = screen.getByRole('dialog', { name: 'Go to date' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveTextContent('content');
    expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument();
  });

  it('shows no actions row without actions', () => {
    const { container } = render(<Dialog {...base}>x</Dialog>);
    expect(container.querySelector('.tq-dialog__actions')).toBeNull();
  });

  it('closes with the close button, Escape, and a click outside', async () => {
    const onClose = vi.fn();
    const { container } = render(<Dialog {...base} onClose={onClose}><p>content</p></Dialog>);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await userEvent.keyboard('{Escape}');
    await userEvent.click(container.querySelector('.tq-dialog__scrim')!);
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('does not close when its own content is clicked', async () => {
    const onClose = vi.fn();
    render(<Dialog {...base} onClose={onClose}><p>content</p></Dialog>);
    await userEvent.click(screen.getByText('content'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('moves focus in on open, keeps Tab inside, and returns focus on close', async () => {
    render(<Harness />);
    const opener = screen.getByRole('button', { name: 'Open' });
    await userEvent.click(opener);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    for (let i = 0; i < 6; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
    await userEvent.keyboard('{Escape}');
    expect(opener).toHaveFocus();
  });
});
