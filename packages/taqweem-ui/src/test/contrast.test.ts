import { readFileSync } from 'node:fs';
import { join } from 'node:path';

function load(): string {
  return readFileSync(join(process.cwd(), 'src/styles/tokens.css'), 'utf8');
}

function block(css: string, selectorPart: string): Record<string, string> {
  const m = css.match(new RegExp(`${selectorPart}[^{]*\\{([^}]*)\\}`));
  if (!m) throw new Error(`no block for ${selectorPart}`);
  const out: Record<string, string> = {};
  for (const d of m[1].matchAll(/(--tq-[\w-]+)\s*:\s*([^;]+);/g)) out[d[1]] = d[2].trim();
  return out;
}

function luminance(hex: string): number {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const selectors = {
  light: ':root,\\s*\\[data-theme="light"\\]',
  dark: '\\[data-theme="dark"\\]',
};

const textPairs: [string, string][] = [
  ['text', 'ground'], ['text', 'surface'], ['text-muted', 'ground'], ['text-muted', 'surface'],
  ['on-header', 'header'], ['gold-on-header', 'header'], ['on-accent', 'accent'],
  ['on-today', 'today'], ['friday', 'ground'],
];
const tones = ['gold', 'teal', 'terracotta', 'indigo', 'rose'];
const shapePairs: [string, string][] = [['gold', 'ground'], ['focus', 'ground']];

describe.each(Object.entries(selectors))('%s theme contrast', (_name, selector) => {
  const t = () => block(load(), selector);

  it.each(textPairs)('%s on %s is at least 4.5', (fg, bg) => {
    expect(contrast(t()[`--tq-color-${fg}`], t()[`--tq-color-${bg}`])).toBeGreaterThanOrEqual(4.5);
  });
  it.each(tones)('tone %s on surface is at least 4.5', (tone) => {
    expect(contrast(t()[`--tq-tone-${tone}`], t()['--tq-color-surface'])).toBeGreaterThanOrEqual(4.5);
  });
  it.each(shapePairs)('%s on %s is at least 3', (fg, bg) => {
    expect(contrast(t()[`--tq-color-${fg}`], t()[`--tq-color-${bg}`])).toBeGreaterThanOrEqual(3);
  });
});
