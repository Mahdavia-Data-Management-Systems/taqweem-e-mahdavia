import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { HIJRI_MONTHS } from 'taqweem-core';
import { useTaqweem } from '../../provider/context';
import { Select } from './Select';

/** A month picker in the toolbar's language. */
function Demo({ disabled = false }: { disabled?: boolean }) {
  const { locale } = useTaqweem();
  const [value, setValue] = useState('3');
  return (
    <Select
      label="Month"
      value={value}
      onChange={setValue}
      disabled={disabled}
      options={HIJRI_MONTHS[locale].map((label, i) => ({ value: String(i + 1), label }))}
    />
  );
}

const meta: Meta<typeof Demo> = {
  title: 'Controls/Select',
  component: Demo,
  decorators: [(Story) => <div style={{ maxInlineSize: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
