import type { Meta, StoryObj } from '@storybook/react-vite';
import { OrnamentDivider } from './OrnamentDivider';

const meta: Meta<typeof OrnamentDivider> = {
  title: 'Ornament/OrnamentDivider',
  component: OrnamentDivider,
  decorators: [(Story) => <div style={{ maxInlineSize: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof OrnamentDivider>;

export const Default: Story = {};
export const Diamond: Story = { args: { motif: 'diamond' } };
export const None: Story = { args: { motif: 'none' } };
