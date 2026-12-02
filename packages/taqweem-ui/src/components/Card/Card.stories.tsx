import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Layout/Card',
  component: Card,
  decorators: [(Story) => <div style={{ maxInlineSize: 360 }}><Story /></div>],
  args: {
    children: (
      <>
        <Heading level={3} size="lg">About this month</Heading>
        <Text tone="muted">The third month of the Hijri year.</Text>
      </>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {};
export const Small: Story = { args: { padding: 'sm' } };
export const Large: Story = { args: { padding: 'lg' } };
export const Corners: Story = { args: { ornament: 'corners' } };
