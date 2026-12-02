import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { EventCard } from '../EventCard';
import { EventList } from '../EventList';
import { Sheet, type SheetProps } from './Sheet';

function Demo({ side }: Pick<SheetProps, 'side'>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Show the day</Button>
      <Sheet open={open} onClose={() => setOpen(false)} title="12 Rabiʻ al-Awwal" closeLabel="Close" side={side}>
        <EventList>
          <EventCard title="Milad-un-Nabi ﷺ" day={12} month={3} tone="gold" />
          <EventCard title="Evening gathering" day={12} month={3} tone="teal" />
        </EventList>
      </Sheet>
    </>
  );
}

const meta: Meta<typeof Demo> = { title: 'Overlays/Sheet', component: Demo };
export default meta;
type Story = StoryObj<typeof Demo>;

/** From the bottom under 960px wide; a side panel from 960px. */
export const Default: Story = {};
export const Bottom: Story = { args: { side: 'bottom' } };
export const End: Story = { args: { side: 'end' } };
