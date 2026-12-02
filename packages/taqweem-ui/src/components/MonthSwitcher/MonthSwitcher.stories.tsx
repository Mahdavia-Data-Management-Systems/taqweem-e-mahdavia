import type { Meta, StoryObj } from '@storybook/react-vite';
import { MonthSwitcher } from './MonthSwitcher';

const meta: Meta<typeof MonthSwitcher> = {
  title: 'Calendar/MonthSwitcher',
  component: MonthSwitcher,
  args: {
    month: 3, year: 1448, previousLabel: 'Previous month', nextLabel: 'Next month',
    onPrevious: () => {}, onNext: () => {},
  },
  decorators: [(Story) => <div style={{ maxInlineSize: 380 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof MonthSwitcher>;

export const Default: Story = {};
export const WithPicker: Story = { args: { onTitleClick: () => {} } };
