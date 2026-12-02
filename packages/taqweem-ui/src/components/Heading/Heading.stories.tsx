import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from './Heading';

const meta: Meta<typeof Heading> = {
  title: 'Foundation/Heading',
  component: Heading,
  args: { children: 'Rabiʻ al-Awwal' },
};
export default meta;
type Story = StoryObj<typeof Heading>;

export const Default: Story = {};

export const Levels: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Heading level={1} size="2xl">Level 1, size 2xl</Heading>
      <Heading level={2} size="xl">Level 2, size xl</Heading>
      <Heading level={3} size="lg">Level 3, size lg</Heading>
      <Heading level={4} size="md">Level 4, size md</Heading>
    </div>
  ),
};

export const Languages: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Heading lang="en">Rabiʻ al-Awwal</Heading>
      <Heading lang="ur">ربیع الاوّل</Heading>
      <Heading lang="hi">रबी-उल-अव्वल</Heading>
    </div>
  ),
};
