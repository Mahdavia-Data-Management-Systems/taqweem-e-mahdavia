import type { Meta, StoryObj } from '@storybook/react-vite';
import { CornerOrnament } from './CornerOrnament';

const meta: Meta<typeof CornerOrnament> = {
  title: 'Ornament/CornerOrnament',
  component: CornerOrnament,
  args: { corner: 'start-start' },
  decorators: [
    (Story) => (
      <div
        style={{
          position: 'relative', inlineSize: 240, blockSize: 140,
          background: 'var(--tq-color-surface)', border: '1px solid var(--tq-color-line)',
          borderRadius: 'var(--tq-radius-md)',
        }}
      >
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof CornerOrnament>;

export const Default: Story = {};

export const AllCorners: Story = {
  render: () => (
    <>
      <CornerOrnament corner="start-start" />
      <CornerOrnament corner="start-end" />
      <CornerOrnament corner="end-start" />
      <CornerOrnament corner="end-end" />
    </>
  ),
};
