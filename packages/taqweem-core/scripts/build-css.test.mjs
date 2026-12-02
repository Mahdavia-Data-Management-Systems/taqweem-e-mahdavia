import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cssPath, readTokens, renderCss } from './build-css.mjs';

describe('web stylesheet', () => {
  it('matches tokens.json (if this fails, run `npm run tokens`)', () => {
    const onDisk = readFileSync(cssPath, 'utf8').replace(/\r\n/g, '\n');
    expect(onDisk).toBe(renderCss(readTokens()));
  });
});
