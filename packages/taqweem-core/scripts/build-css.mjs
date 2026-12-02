// Turns src/tokens/tokens.json into the web stylesheet
// ../taqweem-ui/src/styles/tokens.css. Run: npm run tokens
// scripts/build-css.test.mjs fails when the stylesheet is out of date.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const tokensPath = join(root, 'src', 'tokens', 'tokens.json');
export const cssPath = join(root, '..', 'taqweem-ui', 'src', 'styles', 'tokens.css');

const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const px = (n) => `${n}px`;
const lines = (prefix, group, format = (v) => v) =>
  Object.entries(group).map(([k, v]) => `  --tq-${prefix}-${kebab(k)}: ${format(v)};`);

function themeBlock(selector, t) {
  return [
    `${selector} {`,
    ...lines('color', t.color),
    `  --tq-pattern-dot-gain: ${t.patternDotGain};`,
    '',
    ...lines('tone', t.tone),
    '',
    ...lines('radius', t.radius, px),
    `  --tq-ground-glow: ${t.groundGlow};`,
    ...lines('shadow', t.shadow),
    `  color-scheme: ${t.colorScheme};`,
    '}',
  ].join('\n');
}

function baseBlock(b) {
  const stack = (families) => [...families.map((f) => `"${f}"`), ...b.font.fallback].join(', ');
  return [
    ':root {',
    ...lines('space', b.space, px),
    '',
    `  --tq-font-heading: ${stack(b.font.heading)};`,
    `  --tq-font-body: ${stack(b.font.body)};`,
    ...lines('font-size', b.fontSize, px),
    `  --tq-line-height: ${b.lineHeight};`,
    `  --tq-script-scale: ${b.scriptScale};`,
    '',
    `  --tq-target: ${px(b.target)};`,
    `  --tq-radius-pill: ${px(b.radiusPill)};`,
    ...lines('duration', b.duration, (n) => `${n}ms`),
    '}',
  ].join('\n');
}

export function renderCss(tokens) {
  const { light, dark } = tokens.themes;
  return [
    `/* Taqweem design tokens.
   GENERATED from packages/taqweem-core/src/tokens/tokens.json. Do not edit by hand:
   change tokens.json, then run \`npm run tokens\` in packages/taqweem-core.
   Light theme: ${light.name}. Dark theme: ${dark.name}.
   Every colour pair used for text is checked by src/test/contrast.test.ts. */`,
    themeBlock(':root, [data-theme="light"]', light),
    themeBlock('[data-theme="dark"]', dark),
    baseBlock(tokens.base),
    '',
  ].join('\n\n').replace(/\n\n$/, '\n');
}

export const readTokens = () => JSON.parse(readFileSync(tokensPath, 'utf8'));

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(cssPath, renderCss(readTokens()));
  console.log(`tokens: wrote ${cssPath}`);
}
