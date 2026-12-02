import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';

const meta: Meta<typeof Chip> = { title: 'Controls/Chip', component: Chip, args: { children: 'Remembrance' } };
export default meta;
type Story = StoryObj<typeof Chip>;

export const Default: Story = {};
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {(['gold', 'teal', 'terracotta', 'indigo', 'rose'] as const).map((tone) => <Chip key={tone} tone={tone}>{tone}</Chip>)}
    </div>
  ),
};

function FilterDemo() {
  const [on, setOn] = useState(true);
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Chip tone="gold" selected={on} onClick={() => setOn((v) => !v)}>Celebrations</Chip>
      <Chip tone="indigo" onClick={() => {}}>Fasts</Chip>
    </div>
  );
}
export const Filter: Story = { render: () => <FilterDemo /> };
