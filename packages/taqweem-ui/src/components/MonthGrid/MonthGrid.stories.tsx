import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { HIJRI_MONTHS } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import { sampleMonth } from '../../stories/sample';
import { MonthGrid, type MonthGridProps } from './MonthGrid';

type Args = Partial<MonthGridProps> & { length?: number };

/** MonthGrid with sample data in the toolbar's language. */
function Demo({ length = 30, ...args }: Args) {
  const { locale, formatNumber } = useTaqweem();
  const [selected, setSelected] = useState<number | undefined>(12);
  return (
    <MonthGrid
      days={sampleMonth(locale, length)}
      firstWeekday={2}
      today={9}
      selectedDay={selected}
      onSelectDay={setSelected}
      aria-label={`${HIJRI_MONTHS[locale][2]} ${formatNumber(1448)}`}
      {...args}
    />
  );
}

const meta: Meta<Args> = {
  title: 'Calendar/MonthGrid',
  component: Demo,
  decorators: [(Story) => <div style={{ maxInlineSize: 380 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};
export const TwentyNineDays: Story = { args: { length: 29 } };
export const MondayStart: Story = { args: { weekStartsOn: 1 } };
export const NoGregorian: Story = { args: { showGregorian: false } };
export const Comfortable: Story = {
  args: { density: 'comfortable' },
  decorators: [(Story) => <div style={{ minInlineSize: 900 }}><Story /></div>],
};
