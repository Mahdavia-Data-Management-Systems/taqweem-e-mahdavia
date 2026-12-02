import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateBadge } from './DateBadge';

const meta: Meta<typeof DateBadge> = {
  title: 'Calendar/DateBadge',
  component: DateBadge,
  args: { day: 12, label: 'Rabiʻ I' },
};
export default meta;
type Story = StoryObj<typeof DateBadge>;

export const Default: Story = {};
export const NoLabel: Story = { args: { label: undefined } };
