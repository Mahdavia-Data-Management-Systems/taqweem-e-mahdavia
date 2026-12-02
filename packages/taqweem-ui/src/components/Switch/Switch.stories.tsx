import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, type SwitchProps } from './Switch';

function Demo(args: Partial<SwitchProps>) {
  const [checked, setChecked] = useState(args.checked ?? false);
  return <Switch label="Event reminders" {...args} checked={checked} onChange={setChecked} />;
}

const meta: Meta<typeof Demo> = {
  title: 'Controls/Switch',
  component: Demo,
  decorators: [(Story) => <div style={{ maxInlineSize: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
export const On: Story = { args: { checked: true } };
export const Disabled: Story = { args: { disabled: true } };
