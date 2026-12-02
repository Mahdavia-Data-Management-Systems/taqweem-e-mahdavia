import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CalendarEvent } from 'taqweem-core';
import { DayCell } from './DayCell';

const many: CalendarEvent[] = [
  { id: 'a', title: 'Milad-un-Nabi', tone: 'gold' },
  { id: 'b', title: 'Gathering', tone: 'teal' },
  { id: 'c', title: 'Remembrance', tone: 'rose' },
  { id: 'd', title: 'Fast', tone: 'indigo' },
  { id: 'e', title: 'Charity', tone: 'terracotta' },
];

const meta: Meta<typeof DayCell> = {
  title: 'Calendar/DayCell',
  component: DayCell,
  args: { day: 12, gregorianDay: 25 },
  decorators: [(Story) => <div role="row" style={{ inlineSize: 56 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof DayCell>;

export const Default: Story = {};
export const Today: Story = { args: { isToday: true } };
export const Selected: Story = { args: { isSelected: true } };
export const Friday: Story = { args: { isFriday: true } };
export const Outside: Story = { args: { isOutside: true } };
export const WithEvent: Story = { args: { events: many.slice(0, 1) } };
export const ManyEvents: Story = { args: { events: many } };
export const Comfortable: Story = {
  args: { density: 'comfortable', events: many },
  decorators: [(Story) => <div style={{ inlineSize: 140 }}><Story /></div>],
};
