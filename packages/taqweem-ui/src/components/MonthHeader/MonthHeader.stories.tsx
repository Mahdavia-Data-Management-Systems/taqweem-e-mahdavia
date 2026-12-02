import type { Meta, StoryObj } from '@storybook/react-vite';
import { MonthHeader } from './MonthHeader';

const meta: Meta<typeof MonthHeader> = {
  title: 'Calendar/MonthHeader',
  component: MonthHeader,
  args: { month: 3, year: 1448 },
  decorators: [(Story) => <div style={{ maxInlineSize: 380 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof MonthHeader>;

export const Default: Story = {};
export const WithEra: Story = { args: { eraLabel: 'AH' } };
export const Plain: Story = { args: { emblem: false, band: false } };
export const WithActions: Story = {
  args: {
    actions: (
      <>
        <span style={{ fontSize: 12, letterSpacing: '0.08em' }}>TODAY</span>
        <span style={{ fontSize: 12 }}>EN · اردو · हिं</span>
      </>
    ),
  },
};
