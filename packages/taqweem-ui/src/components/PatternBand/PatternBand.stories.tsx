import type { Meta, StoryObj } from '@storybook/react-vite';
import { PatternBand } from './PatternBand';

const meta: Meta<typeof PatternBand> = {
  title: 'Ornament/PatternBand',
  component: PatternBand,
  decorators: [
    (Story) => (
      // The header colour stops short of both edges, leaving the band's strip
      // unpainted so the page shows through its teeth.
      <div style={{ position: 'relative', blockSize: 96, maxInlineSize: 420 }}>
        <div style={{ position: 'absolute', inset: '21px 0', background: 'var(--tq-color-header)' }} />
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof PatternBand>;

/** Follows the theme: zigzag in light, scallop in dark. */
export const Default: Story = {};
export const Zigzag: Story = { args: { variant: 'zigzag' } };
export const Scallop: Story = { args: { variant: 'scallop' } };
export const Arch: Story = { args: { variant: 'arch' } };
export const Top: Story = { args: { position: 'top' } };
