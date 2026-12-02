# taqweem-core

The platform-neutral part of the Taqweem design system. It has no dependency on the DOM, CSS or React, so the web component library (`taqweem-ui`) and the React Native app both use it.

It ships TypeScript source and has no build step.

## What is in it

- **Tokens** (`tokens`): every colour, tone, radius, shadow, space, font size and duration, for the light theme ("Tile Garden") and the dark theme ("Night of the Crescent"). Sizes are plain numbers of pixels and durations are milliseconds, so React Native can use them directly.
- **Names** (`HIJRI_MONTHS`, `GREGORIAN_MONTHS`, `WEEKDAYS`, `WEEKDAYS_SHORT`): in English, Urdu and Hindi.
- **`formatNumber`**: prints a number in Latin digits or the language's own digits.
- **`directionOf`**: `rtl` for Urdu, `ltr` otherwise.
- **Types**: `Locale`, `Direction`, `Theme`, `ThemeSetting`, `Numerals`, `Tone`, `Weekday`, `CalendarDay`, `CalendarEvent`.

```ts
import { tokens, HIJRI_MONTHS, formatNumber } from 'taqweem-core';

const colours = tokens.themes.dark.color;   // colours.ground, colours.textMuted, ...
const gap = tokens.base.space[4];           // 16
```

## Changing a token

`src/tokens/tokens.json` is the source of truth. The web stylesheet `../taqweem-ui/src/styles/tokens.css` is generated from it and must not be edited by hand.

1. Edit `src/tokens/tokens.json`.
2. Run `npm run tokens` to rewrite the stylesheet.
3. Run `npm test` here and in `../taqweem-ui` (which checks text contrast for both themes).

`npm test` fails if the stylesheet is out of date.

Notes on specific tokens:

- The dark theme's `patternDot` is a cool tone close to the ground, so the dots recede instead of glinting.
- `shadow` and `groundGlow` are CSS strings. On React Native, check them against the version in use before relying on them.
- `font.heading` and `font.body` are family names in order of preference; the web stylesheet adds `font.fallback` after them.

## Scripts

| Command | What it does |
|---|---|
| `npm test` | Runs the tests, including the check that the web stylesheet matches `tokens.json`. |
| `npm run typecheck` | Type-checks the source. |
| `npm run tokens` | Regenerates `../taqweem-ui/src/styles/tokens.css`. |
