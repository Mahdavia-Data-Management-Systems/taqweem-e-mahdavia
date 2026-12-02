import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Overlays/Skeleton',
  component: Skeleton,
  decorators: [(Story) => <div style={{ maxInlineSize: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {};
export const Block: Story = { args: { variant: 'block' } };
export const Circle: Story = { args: { variant: 'circle' } };

/** A loading event card. */
export const EventCardLoading: Story = {
  render: () => (
    <div aria-busy="true" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Skeleton variant="block" width="48px" height="58px" />
      <div style={{ flex: 1 }}>
        <Skeleton width="70%" />
        <Skeleton width="40%" />
      </div>
    </div>
  ),
};
