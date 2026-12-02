import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomNav } from './BottomNav';

function Demo() {
  const [value, setValue] = useState('month');
  return (
    <BottomNav
      aria-label="Main"
      value={value}
      onChange={setValue}
      items={[
        { id: 'month', label: 'Month', icon: 'calendar' },
        { id: 'events', label: 'Events', icon: 'list' },
        { id: 'reminders', label: 'Reminders', icon: 'bell' },
        { id: 'settings', label: 'Settings', icon: 'settings' },
      ]}
    />
  );
}

const meta: Meta<typeof Demo> = { title: 'Layout/BottomNav', component: Demo };
export default meta;
type Story = StoryObj<typeof Demo>;

/** A bar under 960px wide; a vertical rail from 960px. Resize the window to see both. */
export const Default: Story = {};
