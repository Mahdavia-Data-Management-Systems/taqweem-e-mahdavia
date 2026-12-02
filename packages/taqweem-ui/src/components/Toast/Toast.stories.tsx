import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';

const meta: Meta<typeof Toast> = { title: 'Overlays/Toast', component: Toast, args: { message: 'Reminder set' } };
export default meta;
type Story = StoryObj<typeof Toast>;

export const Default: Story = {};
export const Success: Story = { args: { tone: 'success', message: 'Language changed' } };
export const Warning: Story = { args: { tone: 'warning', message: 'Could not save the reminder' } };
export const WithAction: Story = {
  args: { message: 'Reminder removed', action: { label: 'Undo', onClick: () => {} }, onDismiss: () => {}, dismissLabel: 'Dismiss' },
};
