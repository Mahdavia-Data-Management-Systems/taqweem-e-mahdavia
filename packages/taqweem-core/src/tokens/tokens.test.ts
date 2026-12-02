import { describe, expect, it } from 'vitest';
import { tokens } from './index';

describe('tokens', () => {
  it('gives both themes the same set of tokens', () => {
    const { light, dark } = tokens.themes;
    for (const group of ['color', 'tone', 'radius', 'shadow'] as const) {
      expect(Object.keys(dark[group])).toEqual(Object.keys(light[group]));
    }
  });

  it('has a tone for every Tone name', () => {
    expect(Object.keys(tokens.themes.light.tone)).toEqual(['gold', 'teal', 'terracotta', 'indigo', 'rose']);
  });

  it('keeps sizes as plain numbers so React Native can use them directly', () => {
    for (const n of [...Object.values(tokens.base.space), ...Object.values(tokens.base.fontSize)]) {
      expect(typeof n).toBe('number');
    }
  });
});
