import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchField, type SearchFieldProps } from './SearchField';

function Demo(args: Partial<SearchFieldProps>) {
  const [value, setValue] = useState(args.value ?? '');
  return (
    <SearchField
      label="Search events" placeholder="Search events" clearLabel="Clear search"
      {...args} value={value} onChange={setValue} onClear={() => setValue('')}
    />
  );
}

const meta: Meta<typeof Demo> = {
  title: 'Controls/SearchField',
  component: Demo,
  decorators: [(Story) => <div style={{ maxInlineSize: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
export const WithText: Story = { args: { value: 'Milad' } };
