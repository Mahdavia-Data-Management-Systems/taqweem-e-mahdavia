import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { EmptyState } from './EmptyState';

const meta: Meta<typeof EmptyState> = {
  title: 'Overlays/EmptyState',
  component: EmptyState,
  args: { title: 'No events this month' },
  decorators: [(Story) => <div style={{ maxInlineSize: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {};
export const WithAction: Story = {
  args: {
    description: 'The next event is in Rajab.',
    action: <Button variant="secondary">Go to Rajab</Button>,
  },
};
export const NoEmblem: Story = { args: { emblem: false } };
