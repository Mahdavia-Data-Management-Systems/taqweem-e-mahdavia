// Runs after `vite build`: copies the font files to dist/fonts/ and puts the
// @font-face rules at the top of dist/styles.css, so the stylesheet refers to
// fonts by relative URL instead of carrying them inline.
import { cpSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = join(root, 'dist', 'styles.css');
if (!existsSync(css)) throw new Error('dist/styles.css is missing: run vite build first');
cpSync(join(root, 'src', 'styles', 'fonts'), join(root, 'dist', 'fonts'), { recursive: true });
const fonts = readFileSync(join(root, 'src', 'styles', 'fonts.css'), 'utf8');
writeFileSync(css, `${fonts}\n${readFileSync(css, 'utf8')}`);
console.log('dist/styles.css: font rules added; fonts copied to dist/fonts/');
