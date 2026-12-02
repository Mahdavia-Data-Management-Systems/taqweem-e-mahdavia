import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { Chip } from './Chip';

describe('Chip', () => {
  itFollowsTheConvention('Chip', Chip, { children: 'Fast' }, 'tq-chip');

  it('is plain text when it has no onClick', () => {
    render(<Chip>Fast</Chip>);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Fast').closest('.tq-chip')!.tagName).toBe('SPAN');
  });

  it('is a toggle button when it has onClick', async () => {
    const onClick = vi.fn();
    render(<Chip onClick={onClick}>Fast</Chip>);
    const button = screen.getByRole('button', { name: 'Fast' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('reports the selected state', () => {
    render(<Chip onClick={() => {}} selected>Fast</Chip>);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('tq-chip--selected');
  });

  it('applies the tone when given and none otherwise', () => {
    const { container } = render(<><Chip>a</Chip><Chip tone="indigo">b</Chip></>);
    const [a, b] = container.querySelectorAll('.tq-chip');
    expect(a.className).not.toMatch(/tq-chip--(gold|teal|terracotta|indigo|rose)/);
    expect(b).toHaveClass('tq-chip--indigo');
  });
});
