import type { Meta, StoryObj } from '@storybook/react-vite';
import { HijriDate } from './HijriDate';

const meta: Meta<typeof HijriDate> = {
  title: 'Calendar/HijriDate',
  component: HijriDate,
  args: { day: 12, month: 3, year: 1448 },
};
export default meta;
type Story = StoryObj<typeof HijriDate>;

export const Default: Story = {};
export const WithEra: Story = { args: { eraLabel: 'AH' } };
export const WithGregorian: Story = { args: { gregorian: { day: 25, month: 8, year: 2026 } } };
export const Stacked: Story = { args: { gregorian: { day: 25, month: 8, year: 2026 }, layout: 'stacked' } };
