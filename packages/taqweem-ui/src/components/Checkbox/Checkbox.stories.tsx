import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, type CheckboxProps } from './Checkbox';

function Demo(args: Partial<CheckboxProps>) {
  const [checked, setChecked] = useState(args.checked ?? false);
  return <Checkbox label="Show Gregorian dates" {...args} checked={checked} onChange={setChecked} />;
}

const meta: Meta<typeof Demo> = { title: 'Controls/Checkbox', component: Demo };
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
export const Checked: Story = { args: { checked: true } };
export const Disabled: Story = { args: { disabled: true } };
