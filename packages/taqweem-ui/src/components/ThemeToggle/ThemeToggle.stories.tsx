import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Theme } from 'taqweem-core';
import { ThemeToggle } from './ThemeToggle';

function Demo({ start = 'light' }: { start?: Theme }) {
  const [value, setValue] = useState<Theme>(start);
  return (
    <ThemeToggle
      value={value}
      onChange={setValue}
      lightLabel="Switch to light theme"
      darkLabel="Switch to dark theme"
    />
  );
}

const meta: Meta<typeof Demo> = { title: 'Controls/ThemeToggle', component: Demo };
export default meta;
type Story = StoryObj<typeof Demo>;

/** In an app, `onChange` feeds TaqweemProvider; here the button only flips its own icon. */
export const Default: Story = {};
export const FromDark: Story = { args: { start: 'dark' } };
