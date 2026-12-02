import type { Meta, StoryObj } from '@storybook/react-vite';
import { WeekdayRow } from './WeekdayRow';

const meta: Meta<typeof WeekdayRow> = {
  title: 'Calendar/WeekdayRow',
  component: WeekdayRow,
  decorators: [(Story) => <div role="grid" style={{ maxInlineSize: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof WeekdayRow>;

export const Default: Story = {};
export const MondayStart: Story = { args: { weekStartsOn: 1 } };
export const SaturdayStart: Story = { args: { weekStartsOn: 6 } };
export const Long: Story = {
  args: { format: 'long' },
  decorators: [(Story) => <div style={{ minInlineSize: 720 }}><Story /></div>],
};
export const NoFridayHighlight: Story = { args: { highlightFriday: false } };
