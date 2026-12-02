import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta: Meta<typeof Button> = { title: 'Controls/Button', component: Button, args: { children: 'All events' } };
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {};
export const Secondary: Story = { args: { variant: 'secondary', children: 'Go to date' } };
export const Ghost: Story = { args: { variant: 'ghost', children: 'Today' } };
export const Large: Story = { args: { size: 'lg' } };
export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [(Story) => <div style={{ maxInlineSize: 320 }}><Story /></div>],
};
export const WithIcons: Story = { args: { variant: 'secondary', startIcon: 'calendar', endIcon: 'chevron-end', children: 'Go to date' } };
export const Disabled: Story = { args: { disabled: true } };
export const Languages: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button lang="en">All events</Button>
      <Button lang="ur">تمام تقریبات</Button>
      <Button lang="hi">सभी कार्यक्रम</Button>
    </div>
  ),
};
