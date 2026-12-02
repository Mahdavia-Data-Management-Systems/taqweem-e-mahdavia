import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../Text';
import { Tabs } from './Tabs';

function Demo() {
  const [value, setValue] = useState('upcoming');
  return (
    <Tabs
      aria-label="Events"
      value={value}
      onChange={setValue}
      tabs={[
        { id: 'upcoming', label: 'Upcoming' },
        { id: 'all', label: 'All' },
        { id: 'past', label: 'Past' },
      ]}
    >
      <Text tone="muted">Showing: {value}</Text>
    </Tabs>
  );
}

const meta: Meta<typeof Demo> = {
  title: 'Layout/Tabs',
  component: Demo,
  decorators: [(Story) => <div style={{ maxInlineSize: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
