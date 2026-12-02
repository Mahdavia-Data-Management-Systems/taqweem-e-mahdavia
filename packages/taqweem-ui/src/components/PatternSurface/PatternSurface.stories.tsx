import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../Text';
import { PatternSurface } from './PatternSurface';

const meta: Meta<typeof PatternSurface> = {
  title: 'Ornament/PatternSurface',
  component: PatternSurface,
  args: {
    style: { padding: 24, minBlockSize: 160, maxInlineSize: 360 },
    children: <Text>Content sits above the pattern and stays easy to read.</Text>,
  },
};
export default meta;
type Story = StoryObj<typeof PatternSurface>;

export const Default: Story = {};
export const DotsSoft: Story = { args: { intensity: 'soft' } };
export const Girih: Story = { args: { pattern: 'girih' } };
export const GirihSoft: Story = { args: { pattern: 'girih', intensity: 'soft' } };
