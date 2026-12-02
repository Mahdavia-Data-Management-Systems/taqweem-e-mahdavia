import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Locale } from 'taqweem-core';
import { LanguageSwitcher } from './LanguageSwitcher';

function Demo({ short = false }: { short?: boolean }) {
  const [value, setValue] = useState<Locale>('en');
  return (
    <LanguageSwitcher
      aria-label="Language"
      value={value}
      onChange={setValue}
      labels={short ? { en: 'En', ur: 'اردو', hi: 'हिं' } : undefined}
    />
  );
}

const meta: Meta<typeof Demo> = { title: 'Controls/LanguageSwitcher', component: Demo };
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
export const ShortLabels: Story = { args: { short: true } };
