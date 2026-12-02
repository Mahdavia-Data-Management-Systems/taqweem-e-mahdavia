import type { Meta, StoryObj } from '@storybook/react-vite';
import { Emblem } from './Emblem';

const meta: Meta<typeof Emblem> = { title: 'Ornament/Emblem', component: Emblem, args: { size: 48 } };
export default meta;
type Story = StoryObj<typeof Emblem>;

/** Follows the theme: switch the theme in the toolbar to see it change. */
export const Default: Story = {};
export const Star: Story = { args: { variant: 'star' } };
export const Crescent: Story = { args: { variant: 'crescent' } };
