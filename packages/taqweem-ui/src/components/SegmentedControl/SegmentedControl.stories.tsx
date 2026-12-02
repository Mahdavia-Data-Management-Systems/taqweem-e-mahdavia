import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SegmentedControl } from './SegmentedControl';

function Demo() {
  const [value, setValue] = useState('month');
  return (
    <SegmentedControl
      aria-label="View"
      value={value}
      onChange={setValue}
      options={[
        { value: 'month', label: 'Month' },
        { value: 'year', label: 'Year' },
        { value: 'list', label: 'List' },
      ]}
    />
  );
}

const meta: Meta<typeof Demo> = { title: 'Controls/SegmentedControl', component: Demo };
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
export const OnHeader: Story = {
  decorators: [
    (Story) => (
      <div style={{ padding: 16, background: 'var(--tq-color-header)', color: 'var(--tq-color-on-header)' }}>
        <Story />
      </div>
    ),
  ],
};
