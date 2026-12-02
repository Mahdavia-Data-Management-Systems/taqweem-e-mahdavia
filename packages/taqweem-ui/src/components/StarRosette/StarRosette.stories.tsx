import type { Meta, StoryObj } from '@storybook/react-vite';
import { StarRosette } from './StarRosette';

const meta: Meta<typeof StarRosette> = { title: 'Ornament/StarRosette', component: StarRosette };
export default meta;
type Story = StoryObj<typeof StarRosette>;

export const Default: Story = {};
export const Filled: Story = { args: { filled: true } };
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <StarRosette size={16} filled />
      <StarRosette size={24} />
      <StarRosette size={40} />
      <StarRosette size={64} />
    </div>
  ),
};
