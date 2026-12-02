import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { Sheet } from './Sheet';

const noop = () => {};
const base = { open: true, onClose: noop, title: 'Events on 12 Rabiʻ al-Awwal', closeLabel: 'Close' };

function Harness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Open</button>
      <Sheet {...base} open={open} onClose={() => setOpen(false)}>
        <button type="button">Inside</button>
      </Sheet>
    </>
  );
}

describe('Sheet', () => {
  itFollowsTheConvention('Sheet', Sheet, { ...base, children: 'x' }, 'tq-sheet', (c) => c.querySelector('.tq-sheet'));

  it('renders nothing when closed', () => {
    const { container } = render(<Sheet {...base} open={false}>content</Sheet>);
    expect(container).toBeEmptyDOMElement();
  });

  it('is a modal dialog named by its title', () => {
    render(<Sheet {...base}><p>content</p></Sheet>);
    const dialog = screen.getByRole('dialog', { name: 'Events on 12 Rabiʻ al-Awwal' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveTextContent('content');
  });

  it('follows the screen size by default and can be pinned to a side', () => {
    const auto = render(<Sheet {...base}>x</Sheet>);
    expect(screen.getByRole('dialog')).toHaveClass('tq-sheet--auto');
    auto.unmount();
    render(<Sheet {...base} side="end">x</Sheet>);
    expect(screen.getByRole('dialog')).toHaveClass('tq-sheet--end');
  });

  it('closes with the close button', async () => {
    const onClose = vi.fn();
    render(<Sheet {...base} onClose={onClose}>x</Sheet>);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes with Escape', async () => {
    const onClose = vi.fn();
    render(<Sheet {...base} onClose={onClose}>x</Sheet>);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes when the area outside it is clicked, but not when the sheet itself is', async () => {
    const onClose = vi.fn();
    const { container } = render(<Sheet {...base} onClose={onClose}><p>content</p></Sheet>);
    await userEvent.click(screen.getByText('content'));
    expect(onClose).not.toHaveBeenCalled();
    await userEvent.click(container.querySelector('.tq-sheet__scrim')!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('moves focus into the sheet when it opens and back to the opener when it closes', async () => {
    render(<Harness />);
    const opener = screen.getByRole('button', { name: 'Open' });
    await userEvent.click(opener);
    expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(opener).toHaveFocus();
  });

  it('keeps Tab inside the sheet', async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    const dialog = screen.getByRole('dialog');
    for (let i = 0; i < 5; i++) {
      await userEvent.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
    await userEvent.tab({ shift: true });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });
});
