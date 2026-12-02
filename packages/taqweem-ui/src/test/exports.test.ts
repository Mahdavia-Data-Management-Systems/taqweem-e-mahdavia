import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as taqweem from '../index';

const dir = join(process.cwd(), 'src/components');
const folders = readdirSync(dir).filter((n) => statSync(join(dir, n)).isDirectory() && n !== 'shared');

describe('package exports', () => {
  it('has the full set of components', () => {
    expect(folders).toHaveLength(42);
  });

  it.each(folders)('%s is exported and has its test, story and style files', (name) => {
    expect(taqweem).toHaveProperty(name);
    for (const suffix of ['.tsx', '.css', '.test.tsx', '.stories.tsx']) {
      expect(existsSync(join(dir, name, `${name}${suffix}`)), `${name}${suffix}`).toBe(true);
    }
    expect(existsSync(join(dir, name, 'index.ts')), 'index.ts').toBe(true);
  });

  it('exports the provider, hook, formatter and name lists', () => {
    for (const name of [
      'TaqweemProvider', 'useTaqweem', 'formatNumber', 'directionOf',
      'HIJRI_MONTHS', 'GREGORIAN_MONTHS', 'WEEKDAYS', 'WEEKDAYS_SHORT',
    ]) {
      expect(taqweem).toHaveProperty(name);
    }
  });
});
