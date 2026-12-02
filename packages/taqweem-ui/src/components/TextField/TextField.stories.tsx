import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField, type TextFieldProps } from './TextField';

function Demo(args: Partial<TextFieldProps>) {
  const [value, setValue] = useState(args.value ?? '');
  return <TextField label="Event name" {...args} value={value} onChange={setValue} />;
}

const meta: Meta<typeof Demo> = {
  title: 'Controls/TextField',
  component: Demo,
  decorators: [(Story) => <div style={{ maxInlineSize: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = { args: { placeholder: 'Name of the event' } };
export const WithHint: Story = { args: { label: 'Year', value: '1448', hint: 'Hijri year' } };
export const WithError: Story = { args: { label: 'Year', value: '0', error: 'Enter a year after 1' } };
export const Disabled: Story = { args: { value: 'Milad-un-Nabi', disabled: true } };
