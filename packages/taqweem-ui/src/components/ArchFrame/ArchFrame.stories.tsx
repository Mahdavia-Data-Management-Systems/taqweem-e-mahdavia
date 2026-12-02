import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { ArchFrame } from './ArchFrame';

const meta: Meta<typeof ArchFrame> = {
  title: 'Ornament/ArchFrame',
  component: ArchFrame,
  decorators: [(Story) => <div style={{ maxInlineSize: 240 }}><Story /></div>],
  args: {
    children: (
      <>
        <Heading level={3} size="2xl" style={{ textAlign: 'center' }}>12</Heading>
        <Text tone="muted" style={{ textAlign: 'center' }}>Rabiʻ al-Awwal</Text>
      </>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof ArchFrame>;

export const Default: Story = {};
export const Ogee: Story = { args: { variant: 'ogee' } };
