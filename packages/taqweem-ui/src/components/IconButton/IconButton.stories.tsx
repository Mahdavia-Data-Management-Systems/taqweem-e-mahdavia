import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';

const meta: Meta<typeof IconButton> = {
  title: 'Controls/IconButton',
  component: IconButton,
  args: { icon: 'bell', label: 'Reminders' },
};
export default meta;
type Story = StoryObj<typeof IconButton>;

export const Default: Story = {};
export const Filled: Story = { args: { variant: 'filled', icon: 'plus', label: 'Add' } };
export const Disabled: Story = { args: { disabled: true } };
