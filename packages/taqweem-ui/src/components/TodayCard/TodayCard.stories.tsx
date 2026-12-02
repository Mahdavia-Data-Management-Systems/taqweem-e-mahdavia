import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../Text';
import { TodayCard } from './TodayCard';

const meta: Meta<typeof TodayCard> = {
  title: 'Calendar/TodayCard',
  component: TodayCard,
  args: {
    day: 9, month: 3, year: 1448, weekday: 3,
    gregorian: { day: 22, month: 8, year: 2026 },
    moonPhase: 'waxing-gibbous', moonLabel: 'Waxing gibbous',
  },
  decorators: [(Story) => <div style={{ maxInlineSize: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof TodayCard>;

export const Default: Story = {};
export const WithContent: Story = { args: { children: <Text tone="muted">Three days until the next event.</Text> } };
export const DateOnly: Story = { args: { gregorian: undefined, moonPhase: undefined } };
