import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Foundation/Text',
  component: Text,
  args: { children: 'The month begins when the new crescent is sighted.' },
};
export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 8 }}>
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => <Text key={size} {...args} size={size} />)}
    </div>
  ),
};

export const Tones: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 8 }}>
      {(['default', 'muted', 'accent'] as const).map((tone) => <Text key={tone} {...args} tone={tone} />)}
    </div>
  ),
};

/** One line in each language, each set in its own script's font and direction. */
export const MixedLanguages: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Text lang="en">The month begins when the new crescent is sighted.</Text>
      <Text lang="ur">مہینہ نئے چاند کے نظر آنے سے شروع ہوتا ہے۔</Text>
      <Text lang="hi">महीना नए चाँद के दिखने से शुरू होता है।</Text>
    </div>
  ),
};
