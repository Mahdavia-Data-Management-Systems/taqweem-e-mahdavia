# Taqweem Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build `taqweem-ui`, a private React component library for a Hijri calendar app (Urdu, Hindi, English; light and dark themes; phone-first), ready for `/design-sync`.

**Architecture:** One package at the repo root. Components are plain React + TypeScript with one CSS file each, styled only through `--tq-*` CSS variables declared per theme. A root `TaqweemProvider` sets language, direction, theme and numerals; components are presentational and receive all data and labels as props. Vite builds `dist/` (ES + CJS, `.d.ts`, one `styles.css`, `fonts/`); Storybook is the local catalogue.

**Tech Stack:** React 18, TypeScript, Vite (library mode), Storybook (react-vite), Vitest + Testing Library + jsdom, `@fontsource/*` for open-licence font files.

**Spec:** `docs/superpowers/specs/2026-11-30-hijri-design-system-design.md`

## Global Constraints

- Repo root: `C:\Noor\Learnings\Personal Upskilling\Repos\design-system`. All paths below are relative to it.
- `package.json`: `"name": "taqweem-ui"`, `"private": true`. Never add a git remote, never publish, never share anything.
- React 18: `react` and `react-dom` at `^18` in devDependencies, `>=18` in peerDependencies. Every other tool: newest stable release that supports React 18.
- The consuming app is Next.js (App Router, static export, no request-time server rendering). The library must be safe there: `dist/taqweem.js` and `dist/taqweem.cjs` begin with `'use client';` (Rollup `output.banner`); no `window`, `document`, `matchMedia` or `navigator` access at module scope or during render, only inside effects and event handlers; no API removed in React 19 (no `defaultProps` on function components, no string refs, no `findDOMNode`).
- Nothing is taken from ishqnama-web except the one font file named in Task 1.
- CSS classes start `tq-`; CSS variables start `--tq-`. No CSS-in-JS, no Tailwind, no hard-coded colours in component CSS: colours come from tokens only.
- CSS uses logical properties only (`margin-inline-start`, `padding-block`, `inset-inline-end`, `text-align: start`). Never `left`/`right`.
- Components contain no fixed interface words. Every visible or spoken label is a prop.
- Fonts load only from files in the package. No remote URLs anywhere in CSS.
- Interactive targets are at least 44px in both dimensions. Base styles target a 360px-wide screen; wider layouts use `@media (min-width: 600px)` and `(min-width: 960px)`.
- Ornament SVGs carry `aria-hidden="true"` and `focusable="false"`. No figurative imagery.
- Animations and transitions sit inside `@media (prefers-reduced-motion: no-preference)`.
- **Component convention (applies to every component task):**
  - Files: `src/components/<Name>/<Name>.tsx`, `<Name>.css`, `<Name>.test.tsx`, `<Name>.stories.tsx`, `index.ts`. The `.tsx` imports its `.css`.
  - Exports `<Name>` (wrapped in `forwardRef`) and `<Name>Props`. Root element has class `tq-<kebab-name>`, merges a `className` prop, and spreads remaining props onto the root.
  - Variant props become modifier classes `tq-<kebab-name>--<value>`.
  - Stories are CSF 3: default export `{ title: '<Group>/<Name>', component }`, a `Default` story, and one named story per variant listed in the task.
  - `src/index.ts` re-exports the component and its props type in the same task.
  - Every test file includes the convention test: renders, root has the `tq-` class, `className` is merged, `ref` points at the root.
- Commit after each task: `git add -A && git commit -m "<type>: <summary>"`.

## Review Focus

1. A 29-day month, and a month whose first day is not on the week's first column, with `weekStartsOn` other than 0: the grid shows the right number of leading blanks and no missing or extra days. (Task 6)
2. A day with more events than fit: DayCell shows at most three marks and a "+n" count, never overflows. (Task 5)
3. A component used with no `TaqweemProvider` above it: it renders with English, left-to-right, light theme and Latin digits, and does not throw. (Task 2)
4. Urdu with `numerals="native"`: every number a component prints (day numbers, years, "+n") uses ۰-۹; Hindi uses ०-९. (Tasks 2, 5, 6)
5. Arrow keys in right-to-left: in Urdu, ArrowLeft moves to the next day and ArrowRight to the previous one. (Task 6)

---

## File structure

```
package.json  tsconfig.json  tsconfig.build.json  vite.config.ts  vitest.config.ts  vitest.setup.ts  .gitignore  README.md
.storybook/main.ts  .storybook/preview.tsx
scripts/copy-fonts.mjs      copies font files from node_modules and the Urdu file into src/styles/fonts/
scripts/finish-css.mjs      after vite build: copies fonts to dist/fonts/, prepends fonts.css to dist/styles.css
src/index.ts                public exports
src/styles/tokens.css       all --tq-* variables, both themes
src/styles/fonts.css        @font-face rules, url("./fonts/<file>") only
src/styles/base.css         .tq-root reset, per-language type rules, focus ring
src/styles/fonts/*.woff2    committed font files
src/provider/               TaqweemProvider.tsx, context.ts, useResolvedTheme.ts
src/i18n/                   names.ts, numerals.ts
src/types.ts                Locale, Theme, Tone, CalendarDay, CalendarEvent
src/components/<Name>/      one folder per component (see convention)
src/test/contrast.test.ts   token contrast check
```

---

### Task 1: Scaffold, build pipeline, tokens, fonts, Storybook

**Files:** everything in the tree above except `src/provider`, `src/i18n`, `src/components`.

**Interfaces — Produces:**
- Scripts: `npm run build` (`vite build && tsc -p tsconfig.build.json && node scripts/finish-css.mjs`), `npm test` (`vitest run`), `npm run storybook` (port 6006), `npm run build-storybook`, `npm run fonts` (`node scripts/copy-fonts.mjs`).
- `dist/taqweem.js` (ES), `dist/taqweem.cjs`, `dist/index.d.ts`, `dist/styles.css`, `dist/fonts/*.woff2`. `package.json` `exports`: `"."` → `{ types, import, require }`, `"./styles.css"` → `./dist/styles.css`. `"sideEffects": ["**/*.css"]`.
- Vite: `build.lib` with `entry: 'src/index.ts'`, `formats: ['es','cjs']`, `fileName: 'taqweem'`, `cssFileName: 'styles'`; `rollupOptions.external: ['react','react-dom','react/jsx-runtime']`. `src/index.ts` imports `./styles/tokens.css` and `./styles/base.css`. `fonts.css` is **not** imported by any source file (Vite's library mode would inline 6 MB of font data); `finish-css.mjs` prepends it to `dist/styles.css`, and `.storybook/preview.tsx` imports it directly.
- Fonts in `src/styles/fonts/` and their families:

  | Family name in CSS | Files | Source |
  |---|---|---|
  | `Marcellus` | latin + latin-ext, 400 | `@fontsource/marcellus/files/` |
  | `Alegreya` | latin + latin-ext, 400, 500, 700; latin 400 italic | `@fontsource/alegreya/files/` |
  | `Noto Serif Devanagari` | devanagari, 400, 600 | `@fontsource/noto-serif-devanagari/files/` |
  | `Jameel Noori Nastaleeq` | `JameelNooriNastaleeq.woff2`, 400 | `C:\Noor\Learnings\Personal Upskilling\Repos\Mahdavia-Data-Management-Systems\ishqnama-web\frontend\public\fonts\JameelNooriNastaleeq.v1.woff2` |

  All `@font-face` rules use `font-display: swap`; keep fontsource's `unicode-range` for each subset.
- Tokens in `src/styles/tokens.css`. Light values on `:root, [data-theme="light"]`; dark on `[data-theme="dark"]`:

  | Token | Light | Dark |
  |---|---|---|
  | `--tq-color-ground` | `#fbfaf5` | `#0f1a30` |
  | `--tq-color-text` | `#17313a` | `#e9e4d4` |
  | `--tq-color-text-muted` | `#5d7780` | `#93a0bb` |
  | `--tq-color-header` | `#14606b` | `#0a1222` |
  | `--tq-color-on-header` | `#fbfaf5` | `#f1ead6` |
  | `--tq-color-gold-on-header` | `#f0cf85` | `#d4af5a` |
  | `--tq-color-surface` | `#ffffff` | `#16233f` |
  | `--tq-color-line` | `#cfe0df` | `#2b3b5e` |
  | `--tq-color-gold` | `#c08a2e` | `#d4af5a` |
  | `--tq-color-accent` | `#c4492f` | `#4fb3a9` |
  | `--tq-color-on-accent` | `#fff7f0` | `#08201e` |
  | `--tq-color-today` | `#14606b` | `#d4af5a` |
  | `--tq-color-on-today` | `#fbfaf5` | `#10182a` |
  | `--tq-color-friday` | `#c4492f` | `#8fd3cb` |
  | `--tq-color-focus` | `#14606b` | `#d4af5a` |
  | `--tq-color-scrim` | `rgb(23 49 58 / 0.45)` | `rgb(0 0 0 / 0.6)` |
  | `--tq-tone-gold` / `-teal` / `-terracotta` / `-indigo` / `-rose` | `#8a6212` / `#14606b` / `#b53f27` / `#3d4f9f` / `#a8456a` | `#d4af5a` / `#4fb3a9` / `#e58a6f` / `#9aa9ee` / `#e594b3` |
  | `--tq-radius-sm` / `-md` / `-lg` | `4px` / `8px` / `10px` | `8px` / `14px` / `18px` |
  | `--tq-radius-control` | `8px` | `999px` |
  | `--tq-ground-glow` | `none` | `radial-gradient(circle at 80% 0%, #1b2c52 0, transparent 55%)` |

  Theme-independent: `--tq-space-1`…`-8` = 4, 8, 12, 16, 20, 24, 32, 40px; `--tq-font-heading`, `--tq-font-body`; `--tq-font-size-xs`…`-2xl` = 12, 14, 16, 18, 22, 28px; `--tq-line-height`; `--tq-target` = 44px; `--tq-shadow-1`, `--tq-shadow-2`; `--tq-duration-fast` = 120ms, `--tq-duration-base` = 200ms.
- `src/styles/base.css`: `.tq-root` sets ground, text colour, body font. Per language, on `.tq-root[lang]` and on any `[lang]` inside it:

  | `lang` | `--tq-font-heading` | `--tq-font-body` | `--tq-line-height` | size adjust |
  |---|---|---|---|---|
  | `en` | `"Marcellus", serif` | `"Alegreya", serif` | `1.45` | none |
  | `hi` | `"Noto Serif Devanagari", serif` | same | `1.6` | none |
  | `ur` | `"Jameel Noori Nastaleeq", serif` | same | `2.1` | `font-size: 1.15em` on text |

  A shared `:focus-visible` ring: `2px solid var(--tq-color-focus)`, `outline-offset: 2px`.
- `.storybook/preview.tsx`: imports `../src/styles/fonts.css`, `tokens.css`, `base.css`; `globalTypes` `theme` (`light`, `dark`) and `locale` (`en`, `ur`, `hi`) as toolbar items; until Task 2, a decorator wrapping each story in `<div className="tq-root" lang dir data-theme>` (`dir="rtl"` for `ur`).
- `.gitignore`: `node_modules`, `dist`, `storybook-static`, `.superpowers`, `.playwright-mcp`, `ds-bundle`, `.ds-sync`, `.design-sync/.cache`.

- [ ] **Step 1:** `git init`; write `package.json`, tsconfigs, `.gitignore`; install dependencies.
- [ ] **Step 2:** Write `scripts/copy-fonts.mjs`, run `npm run fonts`. Check: `src/styles/fonts/` holds the files in the table; the Urdu file is 5,816,828 bytes.
- [ ] **Step 3: Write the failing test** `src/test/contrast.test.ts`: parse `src/styles/tokens.css`, compute WCAG contrast, and for both themes assert ≥ 4.5 for: `text`/`ground`, `text`/`surface`, `text-muted`/`ground`, `text-muted`/`surface`, `on-header`/`header`, `gold-on-header`/`header`, `on-accent`/`accent`, `on-today`/`today`, `friday`/`ground`, each `tone-*`/`surface`; and ≥ 3 for `gold`/`ground` and `focus`/`ground`. `line` is decorative and is not checked.
- [ ] **Step 4:** Run `npm test`. Expected: FAIL, `tokens.css` not found.
- [ ] **Step 5:** Write `tokens.css`, `fonts.css`, `base.css`. Where a table value fails the contrast test, darken (light theme) or lighten (dark theme) that one value until it passes and note the change in the commit message.
- [ ] **Step 6:** Run `npm test`. Expected: PASS.
- [ ] **Step 7:** Write `vite.config.ts`, `src/index.ts`, `scripts/finish-css.mjs`. Run `npm run build`. Expected: the five `dist` outputs exist; the first line of `dist/taqweem.js` and of `dist/taqweem.cjs` is `'use client';`; `dist/styles.css` is under 100 KB, contains `@font-face`, `--tq-color-ground`, and no `data:font`; every `url(` in it starts `./fonts/` and names a file present in `dist/fonts/`.
- [ ] **Step 8:** Set up Storybook with a `Foundations/Tokens` story (colour swatches, and a type sample in each language: "Rabiʻ al-Awwal 1448", "ربیع الاوّل ۱۴۴۸", "रबी-उल-अव्वल १४४८"). Run `npm run build-storybook`. Expected: exits 0.
- [ ] **Step 9:** Commit.

### Task 2: Types, names, numerals, provider

**Files:** `src/types.ts`, `src/i18n/names.ts`, `src/i18n/numerals.ts`, `src/provider/*`, tests beside each, update `.storybook/preview.tsx` and `src/index.ts`.

**Interfaces — Produces:**

```ts
// src/types.ts
export type Locale = 'en' | 'ur' | 'hi';
export type Theme = 'light' | 'dark';
export type ThemeSetting = Theme | 'system';
export type Numerals = 'latin' | 'native';
export type Tone = 'gold' | 'teal' | 'terracotta' | 'indigo' | 'rose';
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;            // 0 = Sunday
export interface CalendarEvent { id: string; title: string; description?: string; tone?: Tone; }
export interface CalendarDay { hijriDay: number; gregorianDay?: number; events?: CalendarEvent[]; }

// src/i18n/numerals.ts
export function formatNumber(n: number, locale: Locale, numerals: Numerals): string;

// src/i18n/names.ts — each is Record<Locale, readonly string[]>
export const HIJRI_MONTHS; export const GREGORIAN_MONTHS;
export const WEEKDAYS; export const WEEKDAYS_SHORT;         // index 0 = Sunday

// src/provider
export interface TaqweemProviderProps { locale?: Locale; theme?: ThemeSetting; numerals?: Numerals; children: React.ReactNode; className?: string; }
export function TaqweemProvider(props): JSX.Element;         // defaults: 'en', 'system', 'latin'
export interface TaqweemContextValue { locale: Locale; dir: 'ltr' | 'rtl'; theme: Theme; numerals: Numerals;
  ornament: { edge: 'zigzag' | 'scallop'; emblem: 'star' | 'crescent' };
  formatNumber(n: number): string; }
export function useTaqweem(): TaqweemContextValue;           // with no provider: en, ltr, light, latin, zigzag, star
```

`TaqweemProvider` renders `<div class="tq-root" lang={locale} dir={dir} data-theme={theme}>`. `'system'` resolves through `matchMedia('(prefers-color-scheme: dark)')` and follows changes. Light → `{ edge: 'zigzag', emblem: 'star' }`; dark → `{ edge: 'scallop', emblem: 'crescent' }`.

Exact names (index order as shown):

- `HIJRI_MONTHS.en`: Muharram, Safar, Rabiʻ al-Awwal, Rabiʻ al-Thani, Jumada al-Ula, Jumada al-Akhirah, Rajab, Shaʻban, Ramadan, Shawwal, Dhu al-Qaʻdah, Dhu al-Hijjah
- `HIJRI_MONTHS.ur`: محرم، صفر، ربیع الاوّل، ربیع الثانی، جمادی الاولیٰ، جمادی الاخریٰ، رجب، شعبان، رمضان، شوّال، ذوالقعدہ، ذوالحجہ
- `HIJRI_MONTHS.hi`: मुहर्रम, सफ़र, रबी-उल-अव्वल, रबी-उस-सानी, जमादी-उल-अव्वल, जमादी-उस-सानी, रजब, शाबान, रमज़ान, शव्वाल, ज़ुल-क़ादा, ज़ुल-हिज्जा
- `GREGORIAN_MONTHS.en`: January … December
- `GREGORIAN_MONTHS.ur`: جنوری، فروری، مارچ، اپریل، مئی، جون، جولائی، اگست، ستمبر، اکتوبر، نومبر، دسمبر
- `GREGORIAN_MONTHS.hi`: जनवरी, फ़रवरी, मार्च, अप्रैल, मई, जून, जुलाई, अगस्त, सितंबर, अक्टूबर, नवंबर, दिसंबर
- `WEEKDAYS.en`: Sunday … Saturday; `WEEKDAYS_SHORT.en`: Sun, Mon, Tue, Wed, Thu, Fri, Sat
- `WEEKDAYS.ur` and `WEEKDAYS_SHORT.ur` (same list): اتوار، پیر، منگل، بدھ، جمعرات، جمعہ، ہفتہ
- `WEEKDAYS.hi`: रविवार, सोमवार, मंगलवार, बुधवार, गुरुवार, शुक्रवार, शनिवार; `WEEKDAYS_SHORT.hi`: रवि, सोम, मंगल, बुध, गुरु, शुक्र, शनि

- [ ] **Step 1: Write the failing tests**

```ts
expect(formatNumber(1448, 'ur', 'native')).toBe('۱۴۴۸');
expect(formatNumber(1448, 'hi', 'native')).toBe('१४४८');
expect(formatNumber(1448, 'ur', 'latin')).toBe('1448');
expect(formatNumber(12, 'en', 'native')).toBe('12');
for (const l of ['en','ur','hi'] as const) {
  expect(HIJRI_MONTHS[l]).toHaveLength(12); expect(GREGORIAN_MONTHS[l]).toHaveLength(12);
  expect(WEEKDAYS[l]).toHaveLength(7); expect(WEEKDAYS_SHORT[l]).toHaveLength(7);
}
expect(HIJRI_MONTHS.en[2]).toBe('Rabiʻ al-Awwal'); expect(HIJRI_MONTHS.ur[8]).toBe('رمضان');
// provider
render(<TaqweemProvider locale="ur" theme="dark" numerals="native"><Probe/></TaqweemProvider>);
// root: lang="ur", dir="rtl", data-theme="dark", class tq-root; Probe sees dir 'rtl', ornament.edge 'scallop', formatNumber(9) === '۹'
// theme="system" with matchMedia mocked dark → data-theme="dark"; firing its change event to light → "light"
// pre-render safety: renderToString(<TaqweemProvider theme="system"><Probe/></TaqweemProvider>) from 'react-dom/server' with window.matchMedia deleted → no throw, markup has data-theme="light"
// Review Focus 3: render(<Probe/>) with no provider → locale 'en', dir 'ltr', theme 'light', formatNumber(9) === '9', no throw
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL (modules missing).
- [ ] **Step 3:** Implement the files to the signatures above.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Replace the Storybook decorator with `<TaqweemProvider locale theme>` plus a `numerals` toolbar item. Add `Foundations/Names` story listing all month and weekday names in the three languages (the owner reviews spellings here). `npm run build-storybook` exits 0.
- [ ] **Step 6:** Commit.

### Task 3: Foundation — Text, Heading, Icon

**Interfaces — Consumes:** `useTaqweem`, `Locale`. **Produces:**

| Component | Props (besides the convention) | Tests assert |
|---|---|---|
| `Text` | `as?: 'p'\|'span'\|'div'` (`'p'`), `size?: 'xs'\|'sm'\|'md'\|'lg'` (`'md'`), `tone?: 'default'\|'muted'\|'accent'`, `lang?: Locale` | `lang="ur"` sets `lang="ur"` and `dir="rtl"` on the element; `lang="hi"` sets `dir="ltr"`; no `lang` prop → neither attribute |
| `Heading` | `level?: 1\|2\|3\|4` (`2`), `size?: 'md'\|'lg'\|'xl'\|'2xl'` (`'xl'`), `lang?: Locale` | `level={3}` renders `h3`; same `lang` behaviour as Text |
| `Icon` | `name: IconName`, `size?: number` (`20`), `label?: string` | no `label` → `aria-hidden="true"`; with `label` → `role="img"` and `aria-label`; `chevron-start`/`chevron-end` get class `tq-icon--flip` when context `dir` is `rtl` |

`IconName` = `'calendar' | 'bell' | 'search' | 'globe' | 'chevron-start' | 'chevron-end' | 'chevron-down' | 'close' | 'sun' | 'moon' | 'check' | 'plus' | 'list' | 'settings'`. Icons are inline SVG, 24×24 viewBox, `stroke="currentColor"`, 1.5 stroke, drawn in this project (no icon package).

Stories: `Text` (Sizes, Tones, MixedLanguages), `Heading` (Levels), `Icon` (All).

- [ ] Steps: failing tests → run (FAIL) → implement → run (PASS) → stories build → commit.

### Task 4: Ornament

**Interfaces — Consumes:** `useTaqweem().ornament`. **Produces** (all decorative, `aria-hidden`, colour from `currentColor` defaulting to `var(--tq-color-gold)`):

| Component | Props | Tests assert |
|---|---|---|
| `StarRosette` | `size?: number` (`32`), `filled?: boolean` | renders an `svg` with `aria-hidden="true"`; eight-point star = two squares, one rotated 45° |
| `Emblem` | `variant?: 'star'\|'crescent'`, `size?: number` (`36`) | no `variant`: light theme → class `tq-emblem--star`, dark → `tq-emblem--crescent`; `variant` overrides |
| `PatternBand` | `variant?: 'zigzag'\|'scallop'\|'arch'`, `height?: number` (`22`), `position?: 'top'\|'bottom'` (`'bottom'`) | follows theme like Emblem (light zigzag, dark scallop); `variant="arch"` overrides |
| `OrnamentDivider` | `motif?: 'star'\|'diamond'\|'none'` (`'star'`) | root has `role="separator"`; motif svg is `aria-hidden` |
| `ArchFrame` | `children`, `variant?: 'pointed'\|'ogee'` (`'pointed'`) | children render inside; frame svg/shape is `aria-hidden` |
| `CornerOrnament` | `corner: 'start-start'\|'start-end'\|'end-start'\|'end-end'`, `size?: number` (`28`) | modifier class per corner; positioned with logical insets |
| `PatternSurface` | `children`, `pattern?: 'dots'\|'girih'` (`'dots'`), `intensity?: 'faint'\|'soft'` (`'faint'`) | children render; modifier classes applied |

`PatternBand` fills its colour from `var(--tq-color-ground)` so it reads as the body rising into the header, as in the approved mockup (`.superpowers/brainstorm/384-1796030148/content/visual-direction.html`, directions B and C). Draw each motif as a repeating SVG `<pattern>` so it scales to any width. `girih` is an interlaced eight-point-star tiling at ≤ 8% opacity.

Stories: each component `Default` plus one per variant; `Ornament/Overview` showing all in both themes.

- [ ] Steps: failing tests → FAIL → implement → PASS → stories build → commit.

### Task 5: Calendar parts

**Interfaces — Consumes:** `useTaqweem`, `Tone`, `CalendarEvent`, `HIJRI_MONTHS`, `GREGORIAN_MONTHS`, `WEEKDAYS`, `WEEKDAYS_SHORT`, `Weekday`. **Produces:**

| Component | Props | Tests assert |
|---|---|---|
| `EventMarker` | `tone?: Tone` (`'terracotta'`), `shape?: 'diamond'\|'dot'` (`'diamond'`) | class `tq-event-marker--<tone>`; `aria-hidden` |
| `MoonPhase` | `phase: 'new'\|'waxing-crescent'\|'first-quarter'\|'waxing-gibbous'\|'full'\|'waning-gibbous'\|'last-quarter'\|'waning-crescent'`, `size?: number` (`20`), `label?: string` | with `label` → `role="img"` + `aria-label`; without → `aria-hidden` |
| `DayCell` | `day: number`, `gregorianDay?: number`, `events?: CalendarEvent[]`, `isToday?`, `isSelected?`, `isFriday?`, `isOutside?`, `density?: 'compact'\|'comfortable'` (`'compact'`), `onSelect?(day: number)`, `tabIndex?`, `aria-label?` | renders a `button` with `role="gridcell"`; `isToday` → `aria-current="date"`; `isSelected` → `aria-selected="true"`; click calls `onSelect(day)`; Urdu + native numerals prints `۱۲` for 12 (Review Focus 4); 5 events in compact → exactly 3 `.tq-event-marker` and text `+2` (Review Focus 2; `+۲` in Urdu native); comfortable shows first event title and `+4`; `isOutside` → `disabled` |
| `WeekdayRow` | `weekStartsOn?: Weekday` (`0`), `format?: 'short'\|'long'` (`'short'`), `labels?: string[]` (7, Sunday first), `highlightFriday?: boolean` (`true`) | 7 cells with `role="columnheader"`; `weekStartsOn={1}` in English starts `Mon`; Urdu starts `اتوار`; `labels` overrides; Friday cell has class `tq-weekday-row__day--friday` |
| `DateBadge` | `day: number`, `label?: string` | arched shape; prints formatted number and label |
| `HijriDate` | `day: number`, `month: number` (1-12), `year: number`, `gregorian?: { day: number; month: number; year: number }`, `eraLabel?: string`, `layout?: 'inline'\|'stacked'` (`'inline'`), `monthName?: string` | English: text contains `12 Rabiʻ al-Awwal 1448`; with `eraLabel="AH"` ends `1448 AH`; Urdu native: `۱۲ ربیع الاوّل ۱۴۴۸`; `gregorian` renders `25 August 2026` in a `.tq-hijri-date__gregorian` element; `monthName` overrides |

Stories: every variant above; `DayCell` also `ManyEvents`, `Today`, `Friday`.

- [ ] Steps: failing tests → FAIL → implement → PASS → stories build → commit.

### Task 6: Calendar composites — MonthGrid, MonthHeader, MonthSwitcher

**Interfaces — Consumes:** Task 4 and Task 5 components, `CalendarDay`, `Weekday`, `Icon`. **Produces:**

```ts
export interface MonthGridProps {
  days: CalendarDay[];                 // the month's days in order, 29 or 30 entries
  firstWeekday: Weekday;               // weekday of day 1
  weekStartsOn?: Weekday;              // default 0
  today?: number; selectedDay?: number;
  onSelectDay?(day: number): void;
  density?: 'compact' | 'comfortable'; // default 'compact'
  highlightFriday?: boolean;           // default true
  showGregorian?: boolean;             // default true
  showWeekdays?: boolean;              // default true
  'aria-label': string;
}
export interface MonthHeaderProps { month: number; year: number; monthName?: string; eraLabel?: string;
  emblem?: boolean /* default true */; band?: boolean /* default true */; actions?: React.ReactNode; children?: React.ReactNode; }
export interface MonthSwitcherProps { month: number; year: number; monthName?: string;
  onPrevious(): void; onNext(): void; previousLabel: string; nextLabel: string; onTitleClick?(): void; }
```

`MonthGrid`: `role="grid"`, rows `role="row"`, leading blanks `= (firstWeekday - weekStartsOn + 7) % 7`. Roving tabindex: one cell focusable (selected, else today, else day 1). Keys: ArrowUp/Down ±7 days; ArrowLeft/Right ∓1/±1 in `ltr` and reversed in `rtl`; Home/End go to the first/last day of the row; movement stops at day 1 and the last day. Enter/Space select. `MonthHeader` uses `--tq-color-header`, shows `Emblem`, heading with the month name in the active language, the year via `formatNumber`, and `PatternBand` at its bottom edge.

- [ ] **Step 1: Write the failing tests**

```tsx
// 30 days, firstWeekday 2 → 2 blank cells, 30 gridcells with buttons; aria-label on the grid
// Review Focus 1: 29 days, firstWeekday 0, weekStartsOn 1 → 6 blanks, 29 day buttons, last is 29
// firstWeekday 6, weekStartsOn 6 → 0 blanks
// today={9} → day 9 has aria-current="date"; selectedDay={12} → aria-selected and tabindex 0, all others -1
// click day 17 → onSelectDay(17)
// keyboard (ltr): focus 9, ArrowRight → focus 10; ArrowDown → 17; ArrowLeft at 1 stays at 1; ArrowDown at 28 of 30 stays
// Review Focus 5: inside <TaqweemProvider locale="ur">, focus 9, ArrowLeft → 10, ArrowRight → 9
// showGregorian={false} → no .tq-day-cell__gregorian; Fridays (column of weekday 5) have tq-day-cell--friday
// Review Focus 4: Urdu native → day buttons read ۱ … ۳۰
// MonthHeader month={3} year={1448}: English heading "Rabiʻ al-Awwal", text "1448"; Hindi heading "रबी-उल-अव्वल"; dark theme → band tq-pattern-band--scallop
// MonthSwitcher: two buttons named by previousLabel/nextLabel; clicks call handlers; in rtl the previous button holds the chevron-start icon with the flip class
```

- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement to the interfaces above.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Stories: `MonthGrid` (Default, Comfortable, TwentyNineDays, MondayStart, NoGregorian), `MonthHeader` (Default, WithActions), `MonthSwitcher`. Story data: Rabiʻ al-Awwal 1448, `firstWeekday: 2`, Gregorian days starting at 14, events on days 12, 17, 27. Build Storybook.
- [ ] **Step 6:** Commit.

### Task 7: Events — EventCard, EventList, TodayCard

**Interfaces — Consumes:** `DateBadge`, `HijriDate`, `MoonPhase`, `OrnamentDivider`, `CalendarEvent`, `Tone`. **Produces:**

| Component | Props | Tests assert |
|---|---|---|
| `EventCard` | `title: string`, `day: number`, `month: number`, `monthLabel?: string`, `description?: string`, `tone?: Tone`, `meta?: React.ReactNode`, `onClick?()` | with `onClick` the root is a `button`, otherwise an `article`; shows `DateBadge` with the day; title is an `h3`; tone class applied |
| `EventList` | `children`, `heading?: string`, `empty?: React.ReactNode` | root `ul`/`role="list"`, each child wrapped in `li`; zero children renders `empty` instead |
| `TodayCard` | `day`, `month`, `year`, `weekday: Weekday`, `gregorian?`, `eraLabel?`, `moonPhase?`, `moonLabel?: string`, `children?` | prints weekday name in the active language, the Hijri date, the Gregorian date when given; `children` render below a divider |

Stories: `EventCard` (Default, Tones, LongTitle, Clickable), `EventList` (Default, Empty), `TodayCard`. `LongTitle` uses a 90-character title in each language; the title wraps to at most 2 lines with `line-clamp` and the Urdu ascenders are not clipped (`overflow` is on a wrapper with block padding, not on the text line).

- [ ] Steps: failing tests → FAIL → implement → PASS → stories build → commit.

### Checkpoint A: owner review

- [ ] Run `npm run storybook` in the background and give the owner `http://localhost:6006`. Ask them to check, using the toolbar's theme and language switches: fonts, colours, ornament, and the spellings on `Foundations/Names`. Apply what they ask before Task 8. Stop and wait here.

### Task 8: Controls — Button, IconButton, Chip, Switch, Checkbox

| Component | Props | Tests assert |
|---|---|---|
| `Button` | `variant?: 'primary'\|'secondary'\|'ghost'` (`'primary'`), `size?: 'md'\|'lg'` (`'md'`), `fullWidth?`, `startIcon?: IconName`, `endIcon?: IconName`, native button props | `type="button"` by default; `disabled` blocks `onClick`; variant class |
| `IconButton` | `icon: IconName`, `label: string` (required), `variant?: 'ghost'\|'filled'` | accessible name is `label` |
| `Chip` | `tone?: Tone`, `selected?: boolean`, `onClick?()`, `children` | with `onClick`: a `button` with `aria-pressed` equal to `selected`; without: a `span` |
| `Switch` | `checked: boolean`, `onChange(checked: boolean)`, `label: string`, `disabled?` | `role="switch"`, `aria-checked`; click and Space call `onChange(!checked)` |
| `Checkbox` | `checked: boolean`, `onChange(checked: boolean)`, `label: string`, `disabled?` | native `input type="checkbox"` reachable by its label text; click toggles |

- [ ] Steps: failing tests → FAIL → implement → PASS → stories (each variant, `Disabled`) build → commit.

### Task 9: Inputs and switchers — TextField, SearchField, Select, SegmentedControl, LanguageSwitcher, ThemeToggle

| Component | Props | Tests assert |
|---|---|---|
| `TextField` | `label: string`, `value: string`, `onChange(value: string)`, `hint?: string`, `error?: string`, `type?: 'text'\|'number'\|'email'`, `placeholder?` | input reachable by label; `error` sets `aria-invalid="true"` and is linked by `aria-describedby`; typing calls `onChange` with the string |
| `SearchField` | `label: string`, `value`, `onChange(value)`, `onClear?()`, `clearLabel?: string`, `placeholder?` | `type="search"`; clear button appears only when `value` is non-empty and `onClear` is set, named by `clearLabel` |
| `Select` | `label: string`, `value: string`, `onChange(value)`, `options: { value: string; label: string }[]` | native `select` reachable by label; choosing calls `onChange` with the value |
| `SegmentedControl` | `value: string`, `onChange(value)`, `options: { value: string; label: string; lang?: Locale }[]`, `'aria-label': string` | `role="radiogroup"`, each option `role="radio"` with `aria-checked`; arrow keys move and select, reversed in `rtl` |
| `LanguageSwitcher` | `value: Locale`, `onChange(locale: Locale)`, `'aria-label': string`, `labels?: Record<Locale, string>` | default labels `English`, `اردو`, `हिन्दी`, each rendered with its own `lang` attribute; click on اردو calls `onChange('ur')` |
| `ThemeToggle` | `value: Theme`, `onChange(theme: Theme)`, `lightLabel: string`, `darkLabel: string` | a button whose name is the label of the theme it switches **to**; click calls `onChange` with the other theme; sun icon in dark, moon in light |

- [ ] Steps: failing tests → FAIL → implement → PASS → stories build → commit.

### Task 10: Layout — AppBar, BottomNav, Card, Tabs

| Component | Props | Tests assert |
|---|---|---|
| `AppBar` | `title?: React.ReactNode`, `start?: React.ReactNode`, `end?: React.ReactNode`, `band?: boolean` (`false`) | root is `header`; slots render in order start, title, end |
| `BottomNav` | `items: { id: string; label: string; icon: IconName }[]`, `value: string`, `onChange(id: string)`, `'aria-label': string` | root `nav` with the label; active item has `aria-current="page"`; click calls `onChange(id)`. CSS: fixed to the bottom under 960px with `env(safe-area-inset-bottom)` padding; at 960px+ becomes a vertical rail at the inline start |
| `Card` | `children`, `ornament?: 'none'\|'corners'` (`'none'`), `padding?: 'sm'\|'md'\|'lg'` (`'md'`), `as?: 'div'\|'section'\|'article'` | `ornament="corners"` renders four `CornerOrnament` |
| `Tabs` | `tabs: { id: string; label: string }[]`, `value: string`, `onChange(id)`, `children` (the active panel), `'aria-label': string` | `role="tablist"`/`tab`/`tabpanel`, `aria-selected`, `aria-controls`; arrow keys move focus and select, reversed in `rtl` |

- [ ] Steps: failing tests → FAIL → implement → PASS → stories build → commit.

### Task 11: Overlays and feedback — Sheet, Dialog, Toast, EmptyState, Skeleton

| Component | Props | Tests assert |
|---|---|---|
| `Sheet` | `open: boolean`, `onClose()`, `title: string`, `closeLabel: string`, `children`, `side?: 'auto'\|'bottom'\|'end'` (`'auto'`) | closed → renders nothing; open → `role="dialog"`, `aria-modal="true"`, named by `title`; Escape and scrim click call `onClose`; focus moves into the sheet on open and returns to the opener on close. CSS: `auto` = bottom sheet under 960px, inline-end side panel at 960px+ |
| `Dialog` | `open`, `onClose()`, `title: string`, `closeLabel: string`, `children`, `actions?: React.ReactNode` | same dialog assertions as Sheet; Tab does not leave the dialog |
| `Toast` | `message: string`, `tone?: 'neutral'\|'success'\|'warning'` (`'neutral'`), `action?: { label: string; onClick(): void }`, `onDismiss?()`, `dismissLabel?: string` | `role="status"`; action button calls its handler |
| `EmptyState` | `title: string`, `description?: string`, `emblem?: boolean` (`true`), `action?: React.ReactNode` | title is a heading; emblem is `aria-hidden` |
| `Skeleton` | `variant?: 'text'\|'block'\|'circle'` (`'text'`), `width?: string`, `height?: string` | `aria-hidden="true"` |

Sheet and Dialog share one focus-trap hook in `src/components/shared/useModal.ts`; both render inline (no portal) so they stay inside `.tq-root` and inherit theme and language.

- [ ] Steps: failing tests → FAIL → implement → PASS → stories build → commit.

### Task 12: Whole-system check and README

- [ ] **Step 1: Write the failing test** `src/test/exports.test.ts`: every folder in `src/components/` (except `shared`) has a same-named export from `src/index.ts`, and has `.stories.tsx` and `.test.tsx` files. Also exported: `TaqweemProvider`, `useTaqweem`, `formatNumber`, the four name constants.
- [ ] **Step 2:** Run; fix any gap until PASS.
- [ ] **Step 3:** Add a `Screens/Month` story composing AppBar, MonthHeader, MonthSwitcher, MonthGrid, EventList of EventCards, BottomNav and a Sheet, with viewport presets 360×740 and 1280×800. This is the reference composition; it is a story only, not an exported component.
- [ ] **Step 3b: Write the failing test** `src/test/prerender.test.tsx` with `// @vitest-environment node` on its first line: `renderToString` of the `Screens/Month` composition (import its story component) inside `<TaqweemProvider locale="ur" theme="system">`, with the Sheet open, does not throw and the markup contains `dir="rtl"`. Run it; fix any render-time browser access until it passes.
- [ ] **Step 4:** `npm test` → all pass. `npm run build` → Task 1 Step 7's checks still hold, and `dist/index.d.ts` contains `MonthGridProps`. `npm run build-storybook` → exits 0. `grep -rnE "(margin|padding|border)-(left|right)|[^-]left:|[^-]right:|#[0-9a-fA-F]{3,8}" src/components --include=*.css` → no matches.
- [ ] **Step 5:** Write `README.md`: what Taqweem is, install-free usage (`import { TaqweemProvider, MonthGrid } from 'taqweem-ui'; import 'taqweem-ui/styles.css'`), the provider props, the theme and language model, the scripts, and that the package is private and never shared.
- [ ] **Step 6:** Commit.

### Checkpoint B: owner review, then sync

- [ ] Show the owner Storybook again (`Screens/Month` first). After their go-ahead, run `/design-sync`: a new Design System artifact named "Taqweem", private to the owner; its sharing is never changed.
