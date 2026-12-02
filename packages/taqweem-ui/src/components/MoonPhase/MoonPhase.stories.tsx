import type { Meta, StoryObj } from '@storybook/react-vite';
import { MOON_PHASES, MoonPhase } from './MoonPhase';

const meta: Meta<typeof MoonPhase> = {
  title: 'Calendar/MoonPhase',
  component: MoonPhase,
  args: { phase: 'waxing-crescent', size: 32 },
};
export default meta;
type Story = StoryObj<typeof MoonPhase>;

export const Default: Story = {};

export const AllPhases: Story = {
  render: () => (
    <div dir="ltr" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {MOON_PHASES.map((phase) => (
        <div key={phase} style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
          <MoonPhase phase={phase} size={32} />
          <code style={{ fontSize: 11 }}>{phase}</code>
        </div>
      ))}
    </div>
  ),
};
