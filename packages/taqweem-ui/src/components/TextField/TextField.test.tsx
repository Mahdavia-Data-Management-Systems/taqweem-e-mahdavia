import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { TextField } from './TextField';

const noop = () => {};

describe('TextField', () => {
  itFollowsTheConvention('TextField', TextField, { label: 'Event name', value: '', onChange: noop }, 'tq-text-field');

  it('is a text input reachable by its label', () => {
    render(<TextField label="Event name" value="Milad" onChange={noop} />);
    const input = screen.getByLabelText('Event name');
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveValue('Milad');
  });

  it('calls onChange with the new text', async () => {
    const onChange = vi.fn();
    render(<TextField label="Event name" value="" onChange={onChange} />);
    await userEvent.type(screen.getByLabelText('Event name'), 'a');
    expect(onChange).toHaveBeenCalledWith('a');
  });

  it('links the hint to the input', () => {
    render(<TextField label="Year" value="" onChange={noop} hint="Hijri year" />);
    expect(screen.getByLabelText('Year')).toHaveAccessibleDescription('Hijri year');
    expect(screen.getByLabelText('Year')).not.toHaveAttribute('aria-invalid');
  });

  it('marks the input invalid and describes it with the error, which replaces the hint', () => {
    render(<TextField label="Year" value="0" onChange={noop} hint="Hijri year" error="Enter a year after 1" />);
    const input = screen.getByLabelText('Year');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter a year after 1');
    expect(screen.queryByText('Hijri year')).toBeNull();
  });

  it('passes type and placeholder to the input', () => {
    render(<TextField label="Year" value="" onChange={noop} type="number" placeholder="1448" />);
    const input = screen.getByLabelText('Year');
    expect(input).toHaveAttribute('type', 'number');
    expect(input).toHaveAttribute('placeholder', '1448');
  });

  it('gives two fields on one page different ids', () => {
    render(<><TextField label="A" value="" onChange={noop} /><TextField label="B" value="" onChange={noop} /></>);
    expect(screen.getByLabelText('A').id).not.toBe(screen.getByLabelText('B').id);
  });
});
