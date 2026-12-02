# Taqweem

A private design system for a Hijri calendar app. It is a React component library with two themes, three languages and its own Arabic-geometric ornament.

- **Themes:** light ("Tile Garden": glazed-tile teal, gold and terracotta on white) and dark ("Night of the Crescent": midnight indigo, soft gold and turquoise).
- **Languages:** English, Urdu (right-to-left, Nastaliq) and Hindi (Devanagari). One language shows at a time.
- **Phone first:** layouts start at 360px wide and open up at 600px and 960px.

This package is private and is not published to any registry. It lives in the `taqweem-e-mahdavia` repository at `packages/taqweem-ui`; the website depends on it by local path (`"taqweem-ui": "file:../packages/taqweem-ui"`) and needs `npm run build` to have run here first.

The platform-neutral parts (design tokens, month and weekday names, `formatNumber`, shared types) live in the sibling package `../taqweem-core`, which the React Native app uses too. This package re-exports the names, the formatter and the types, so web code imports everything from `taqweem-ui`.

## Use

```tsx
import { TaqweemProvider, MonthHeader, MonthGrid } from 'taqweem-ui';
import 'taqweem-ui/styles.css';

export function Screen() {
  return (
    <TaqweemProvider locale="ur" theme="system" numerals="native">
      <MonthHeader month={3} year={1448} />
      <MonthGrid days={days} firstWeekday={2} today={9} aria-label="ربیع الاوّل ۱۴۴۸" />
    </TaqweemProvider>
  );
}
```

Everything must sit inside `TaqweemProvider`. It renders the `.tq-root` wrapper that carries the colours, fonts, language and direction; outside it, components are unstyled.

| Prop | Values | Default |
|---|---|---|
| `locale` | `en`, `ur`, `hi` | `en` |
| `theme` | `light`, `dark`, `system` | `system` |
| `numerals` | `latin`, `native` (۱۲۳ in Urdu, १२३ in Hindi) | `latin` |

`useTaqweem()` returns the active `locale`, `dir`, `theme`, `numerals` and a `formatNumber` function.

## What the system does and does not do

- Components are presentational. The app supplies the days of the month and the events as props; the system does no Hijri date calculation and ships no event data.
- The system ships the names of the Hijri months, Gregorian months and weekdays in the three languages (`HIJRI_MONTHS`, `GREGORIAN_MONTHS`, `WEEKDAYS`, `WEEKDAYS_SHORT`). Every component that prints a name also accepts it as a prop.
- Components contain no fixed interface words. Every label, including labels for screen readers, is a prop, so the app passes text in the active language.
- A single line in another language takes a `lang` prop on `Text` or `Heading`, which picks that script's font and direction.

## Next.js

The built bundle starts with `'use client'` and nothing reads `window` or `document` while rendering, so the components work in the App Router and in a static export. During build-time rendering `theme="system"` renders as light, then follows the device once the page loads.

## Styling

Styles come from CSS variables named `--tq-*`, declared for each theme in `src/styles/tokens.css`. That file is generated: to change a token, edit `../taqweem-core/src/tokens/tokens.json` and run `npm run tokens` in `../taqweem-core`. Component classes start with `tq-`. Write your own layout with the same variables, for example `padding: var(--tq-space-4)` and `color: var(--tq-color-text-muted)`, and with logical properties (`margin-inline-start`, not `margin-left`) so it mirrors correctly in Urdu.

Fonts are bundled in `dist/fonts/` and loaded by `styles.css`: Marcellus (English headings), Alegreya (English text and all digits), Noto Serif Devanagari (Hindi) and Jameel Noori Nastaleeq (Urdu). Each font file downloads only when the page shows text in its script.

## Scripts

| Command | What it does |
|---|---|
| `npm run storybook` | Opens the component catalogue at http://localhost:6006. Use the toolbar to switch theme, language and digits. |
| `npm test` | Runs the tests. |
| `npm run build` | Builds `dist/`: `taqweem.js`, `taqweem.cjs`, type declarations, `styles.css` and `fonts/`. |
| `npm run index` | Regenerates the export files after adding a component folder. |
| `npm run fonts` | Copies the font files into `src/styles/fonts/` (already done; needed only to refresh them). |

## Layout of the repository

- `src/components/<Name>/` holds one component: its code, styles, tests and stories.
- `src/styles/` holds the generated tokens stylesheet, the font rules and the base styles.
- `src/provider/` holds `TaqweemProvider`. The names, the number formatter and the shared types are in `../taqweem-core`.
- `src/stories/` holds the foundation pages and `Screens/Month`, the reference screen built from the components.
- The design and the build plan are in `docs/design-system/` at the root of the repository.
