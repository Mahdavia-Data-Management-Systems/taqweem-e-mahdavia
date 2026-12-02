import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from '../IconButton';
import { AppBar } from './AppBar';

const meta: Meta<typeof AppBar> = {
  title: 'Layout/AppBar',
  component: AppBar,
  args: { title: 'Taqweem' },
  decorators: [(Story) => <div style={{ maxInlineSize: 420 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof AppBar>;

export const Default: Story = {};
export const WithControls: Story = {
  args: {
    start: <IconButton icon="chevron-start" label="Back" />,
    end: (
      <>
        <IconButton icon="search" label="Search" />
        <IconButton icon="globe" label="Language" />
      </>
    ),
  },
};
export const WithBand: Story = { args: { band: true, end: <IconButton icon="settings" label="Settings" /> } };
