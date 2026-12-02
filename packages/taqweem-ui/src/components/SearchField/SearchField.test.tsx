import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { SearchField } from './SearchField';

const noop = () => {};

describe('SearchField', () => {
  itFollowsTheConvention('SearchField', SearchField, { label: 'Search events', value: '', onChange: noop }, 'tq-search-field');

  it('is a search input named by its label', () => {
    render(<SearchField label="Search events" value="" onChange={noop} placeholder="Search" />);
    const input = screen.getByRole('searchbox', { name: 'Search events' });
    expect(input).toHaveAttribute('type', 'search');
    expect(input).toHaveAttribute('placeholder', 'Search');
  });

  it('calls onChange with the new text', async () => {
    const onChange = vi.fn();
    render(<SearchField label="Search events" value="" onChange={onChange} />);
    await userEvent.type(screen.getByRole('searchbox'), 'm');
    expect(onChange).toHaveBeenCalledWith('m');
  });

  it('shows a clear button only when there is text and onClear is given', async () => {
    const onClear = vi.fn();
    const { rerender } = render(<SearchField label="Search" value="" onChange={noop} onClear={onClear} clearLabel="Clear" />);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(<SearchField label="Search" value="milad" onChange={noop} clearLabel="Clear" />);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(<SearchField label="Search" value="milad" onChange={noop} onClear={onClear} clearLabel="Clear" />);
    await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });
});
