import type { Meta, StoryObj } from '@storybook/react-vite';
import { useTaqweem } from '../../provider/context';
import { SAMPLE_EVENT_TITLES } from '../../stories/sample';
import type { Locale } from 'taqweem-core';
import { EventCard, type EventCardProps } from './EventCard';

const LONG: Record<Locale, string> = {
  en: 'A gathering of remembrance and recitation held after the evening prayer, open to every household',
  ur: 'نمازِ مغرب کے بعد ذکر و تلاوت کی محفل جس میں ہر گھرانے کو شرکت کی دعوت دی جاتی ہے اور سب شریک ہوتے ہیں',
  hi: 'मग़रिब की नमाज़ के बाद ज़िक्र और तिलावत की महफ़िल जिसमें हर घराने को शामिल होने की दावत दी जाती है',
};

/** EventCard with a sample title in the toolbar's language. */
function Demo({ long, ...args }: Partial<EventCardProps> & { long?: boolean }) {
  const { locale } = useTaqweem();
  return <EventCard title={long ? LONG[locale] : SAMPLE_EVENT_TITLES[locale][0]} day={12} month={3} {...args} />;
}

const meta: Meta<typeof Demo> = {
  title: 'Calendar/EventCard',
  component: Demo,
  decorators: [(Story) => <div style={{ maxInlineSize: 360, display: 'grid', gap: 12 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
export const WithDetail: Story = {
  args: { monthLabel: 'Rabiʻ I', description: 'Recurs every Hijri year', meta: 'All day' },
};
export const LongTitle: Story = { args: { long: true } };
export const Clickable: Story = { args: { onClick: () => {} } };
export const Tones: Story = {
  render: () => (
    <>
      {(['gold', 'teal', 'terracotta', 'indigo', 'rose'] as const).map((tone) => (
        <Demo key={tone} tone={tone} />
      ))}
    </>
  ),
};
