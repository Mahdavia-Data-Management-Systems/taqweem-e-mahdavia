import type { Meta, StoryObj } from '@storybook/react-vite';
import { ICON_NAMES, Icon } from './Icon';

const meta: Meta<typeof Icon> = {
  title: 'Foundation/Icon',
  component: Icon,
  args: { name: 'calendar', size: 24 },
};
export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {};

export const All: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 16 }}>
      {ICON_NAMES.map((name) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name={name} size={24} />
          <code dir="ltr" style={{ fontSize: 12 }}>{name}</code>
        </div>
      ))}
    </div>
  ),
};
