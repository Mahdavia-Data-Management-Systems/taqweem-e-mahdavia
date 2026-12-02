// Copies the font files the system bundles into src/styles/fonts/.
// Open-licence fonts come from @fontsource packages; the Urdu font is the
// owner's own file. Run once (npm run fonts); the copies are committed.
import { copyFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'src', 'styles', 'fonts');
mkdirSync(out, { recursive: true });

const fromPackage = {
  '@fontsource/marcellus': ['marcellus-latin-400-normal', 'marcellus-latin-ext-400-normal'],
  '@fontsource/alegreya': [
    'alegreya-latin-400-normal', 'alegreya-latin-500-normal', 'alegreya-latin-700-normal',
    'alegreya-latin-ext-400-normal', 'alegreya-latin-ext-500-normal', 'alegreya-latin-ext-700-normal',
    'alegreya-latin-400-italic',
  ],
  '@fontsource/noto-serif-devanagari': [
    'noto-serif-devanagari-devanagari-400-normal', 'noto-serif-devanagari-devanagari-600-normal',
  ],
};
for (const [pkg, files] of Object.entries(fromPackage)) {
  for (const f of files) {
    copyFileSync(join(root, 'node_modules', pkg, 'files', `${f}.woff2`), join(out, `${f}.woff2`));
  }
}

const urdu = process.env.TAQWEEM_URDU_FONT ??
  'C:/Noor/Learnings/Personal Upskilling/Repos/Mahdavia-Data-Management-Systems/ishqnama-web/frontend/public/fonts/JameelNooriNastaleeq.v1.woff2';
const urduOut = join(out, 'JameelNooriNastaleeq.woff2');
if (existsSync(urdu)) copyFileSync(urdu, urduOut);
else if (!existsSync(urduOut)) throw new Error(`Urdu font not found at ${urdu}; set TAQWEEM_URDU_FONT`);
console.log(`fonts copied to ${out}; Urdu font ${statSync(urduOut).size} bytes`);
