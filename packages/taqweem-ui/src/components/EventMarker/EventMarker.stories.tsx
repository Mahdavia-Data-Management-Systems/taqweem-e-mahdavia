import type { Meta, StoryObj } from '@storybook/react-vite';
import { EventMarker } from './EventMarker';

const meta: Meta<typeof EventMarker> = { title: 'Calendar/EventMarker', component: EventMarker };
export default meta;
type Story = StoryObj<typeof EventMarker>;

export const Default: Story = {};
export const Dot: Story = { args: { shape: 'dot' } };
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {(['gold', 'teal', 'terracotta', 'indigo', 'rose'] as const).map((tone) => (
        <EventMarker key={tone} tone={tone} />
      ))}
    </div>
  ),
};
