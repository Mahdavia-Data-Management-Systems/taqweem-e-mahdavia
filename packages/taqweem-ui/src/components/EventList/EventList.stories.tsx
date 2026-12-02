import type { Meta, StoryObj } from '@storybook/react-vite';
import { useTaqweem } from '../../provider/context';
import { sampleEvents } from '../../stories/sample';
import { EventCard } from '../EventCard';
import { Text } from '../Text';
import { EventList } from './EventList';

/** EventList filled with sample events in the toolbar's language. */
function Demo({ isEmpty = false }: { isEmpty?: boolean }) {
  const { locale } = useTaqweem();
  const byDay = sampleEvents(locale);
  return (
    <EventList heading="This month" empty={<Text tone="muted">No events this month.</Text>}>
      {!isEmpty && Object.entries(byDay).flatMap(([day, events]) =>
        events.slice(0, 1).map((e) => (
          <EventCard key={e.id} title={e.title} day={Number(day)} month={3} tone={e.tone} />
        )))}
    </EventList>
  );
}

const meta: Meta<typeof Demo> = {
  title: 'Calendar/EventList',
  component: Demo,
  decorators: [(Story) => <div style={{ maxInlineSize: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
export const Empty: Story = { args: { isEmpty: true } };
