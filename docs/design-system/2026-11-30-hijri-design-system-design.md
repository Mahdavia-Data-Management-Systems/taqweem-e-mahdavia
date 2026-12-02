# Taqweem — a design system for a Hijri calendar app

Date: 2026-11-30. Status: approved by the owner on 2026-11-30.

Items marked **(my call)** were chosen by Claude, not by the owner, and are open to correction.

## Intent

The owner wants to design a Hijri calendar app in Claude Design. Claude Design builds with whatever design system it is given, so this project creates that system: a React component library, in an empty folder, that is later synced with `/design-sync` to a Design System artifact on claude.ai.

The app shows the Hijri year with events already loaded that recur every Hijri year. It works in Urdu, Hindi and English. Most people will use it on a phone. It should feel spiritual and peaceful, with Arabic and medieval design and ornament.

## Goals

- A component library that Claude Design can build the whole calendar app from, without inventing its own parts.
- Two themes the owner picked from mockups:
  - **Light, "Tile Garden":** white ground, glazed-tile teal, warm gold, terracotta accent, geometric borders.
  - **Dark, "Night of the Crescent":** midnight indigo, soft gold, calm turquoise, rounded quiet shapes.
- Three languages in every component: English (left-to-right), Hindi (left-to-right, Devanagari), Urdu (right-to-left, Nastaliq).
- Phone-first layouts that also work on a desktop browser.
- Ornament that is part of the system (arches, eight-point stars, borders, dividers), so it is used the same way everywhere.

## Non-goals

- The calendar app itself. This folder holds only the design system.
- Hijri date calculation, moon-sighting rules, or the event data. Components receive days and events as props. The system ships only the static names of the twelve months and seven weekdays in the three languages.
- Publishing to npm or any registry.

## Anti-goals

- Reusing anything from ishqnama-web: no colours, type choices, components or layouts. The one exception, at the owner's request, is the Urdu font file.
- Sharing. The artifact is for the owner alone. Nothing in this project shares it with the owner's organisation or anyone else, and the package is marked private.
- Ornament that hurts legibility, or figurative imagery (people or animals) in ornament. **(my call)**

## Constraints

- Urdu font: Jameel Noori Nastaleeq, copied from `C:\Noor\Learnings\Personal Upskilling\Repos\Mahdavia-Data-Management-Systems\ishqnama-web\frontend\public\fonts\JameelNooriNastaleeq.v1.woff2` (5.8 MB).
- All fonts are bundled as files in the package. The artifact's page may not load fonts from other sites.
- The app will be built with Next.js as a single-page app: a static export with no server-side rendering at request time (stated by the owner). The library itself is not a Next.js project; it is a package the Next.js app imports. It must therefore work under the Next.js App Router: the built bundle starts with `'use client'`, nothing touches `window`, `document` or `matchMedia` while rendering (Next.js still pre-renders pages to HTML at build time), and it runs on React 18 (the claude.ai artifact page) and React 19 (current Next.js).
- The build must produce a `dist/` that `/design-sync` can convert: compiled JavaScript, type declarations and one stylesheet.

## Approaches considered

1. **React + TypeScript, plain CSS driven by design tokens (CSS variables), with Storybook.** Each component has stories; `/design-sync` builds its previews from those stories and checks them against Storybook's own render. The owner also gets a local catalogue to browse. Cost: more to install and a longer first sync.
2. **The same without Storybook.** Less setup. Previews are written by hand during the sync and there is no local catalogue, so mistakes in a component are easier to miss.
3. **Tailwind-based system.** Fast to write, but the look lives in utility classes spread through markup, which makes right-to-left handling, per-script line heights and two themes harder to keep consistent.

**Chosen: 1 (my call).** The owner speaks in outcomes and left the how to Claude. Storybook gives the highest-fidelity sync and a way to see every component in both themes and three languages.

## Design

### Name and package

"Taqweem" (calendar), the name the owner chose. Package `taqweem-ui`, `"private": true`. CSS classes are prefixed `tq-`, tokens `--tq-` (prefixes are my call). A local git repository with no remote, so the sync has history to work from and nothing leaves the machine except the sync itself.

### Stack (my call)

React 18 (the claude.ai artifact page supplies React 18, so the library is built and tested against 18, with a peer range of `>=18`). TypeScript, Vite in library mode (ES module and CommonJS output, `.d.ts`, one `styles.css`), Storybook with the React + Vite builder, Vitest with Testing Library: the newest stable release of each that supports React 18. No CSS-in-JS and no Tailwind.

What `/design-sync` needs from this repo: a `package.json` with a build script, a compiled `dist/` (JavaScript, `.d.ts`, one stylesheet), fonts as separate `.woff2` files referenced from that stylesheet by relative URL, and a `.storybook/` folder with ordinary component stories (CSF 3, one default export per component, named story exports). It handles the rest. The 5.8 MB font is within its limits.

### Tokens

CSS variables declared on `:root` and overridden under `[data-theme="light"]` and `[data-theme="dark"]`. Starting values come from the approved mockup:

| Role | Light (Tile Garden) | Dark (Night of the Crescent) |
|---|---|---|
| Ground | `#fbfaf5` | `#0f1a30` |
| Text | `#17313a` | `#e9e4d4` |
| Muted text | `#5d7780` | `#93a0bb` |
| Header surface | `#14606b` | `#0a1222` |
| Card surface | `#ffffff` | `#16233f` |
| Line | `#cfe0df` | `#2b3b5e` |
| Gold (ornament) | `#c08a2e` | `#d4af5a` |
| Accent (actions, event marks) | `#c4492f` | `#4fb3a9` |
| Today | `#14606b` | `#d4af5a` |

Also: a spacing scale on a 4px base, radii (light is squarer, dark is rounder, as in the mockups), elevation, motion durations, and five event tones (gold, teal, terracotta, indigo, rose) for telling kinds of event apart **(my call; the owner has not listed event kinds)**. Every text and background pair must meet WCAG AA contrast; adjust the values above where they fall short.

### Type (my call, to be confirmed in Storybook)

The two mockups used different fonts. One set serves both themes so the app keeps one voice:

- English headings: Marcellus (inscriptional capitals; one weight only, so headings only).
- English body and interface text: Alegreya.
- Hindi: Noto Serif Devanagari.
- Urdu: Jameel Noori Nastaleeq.

Marcellus, Alegreya and Noto Serif Devanagari are open-licence fonts, installed from their `@fontsource` packages and bundled. Each script gets its own size and line height through `[lang]` selectors; Nastaliq needs roughly double the line height of Latin.

### Language and direction

A root `TaqweemProvider` takes `locale` (`en`, `ur`, `hi`), `theme` (`light`, `dark`, `system`) and `numerals` (`latin`, the default, or `native` for ۱۲۳ and १२३) **(numerals option is my call)**. It sets `lang`, `dir` and `data-theme` on its wrapper. Components use CSS logical properties only, so right-to-left needs no separate styles. Directional icons flip in right-to-left. Components never contain fixed interface words; all labels arrive as props.

**One language on screen at a time (confirmed by the owner).** The mockup stacked all three languages only to show the fonts together. In the system, the interface shows the active language. Text and Heading accept a `lang` prop, so a single line in another language (for example an Arabic or Urdu phrase inside an English screen) is still set in the right font and direction.

### Ornament and theme (my call)

Each theme carries its own ornament defaults as tokens, matching the mockups: light uses the zigzag edge, the eight-point star emblem and squarer corners; dark uses the scallop edge, the crescent emblem, pill-shaped buttons and a soft radial glow on the ground. Ornament components follow the theme by default and take a `variant` prop to override it.

### Calendar conventions (my call)

- The week starts on Sunday by default; MonthGrid and WeekdayRow take `weekStartsOn`.
- Fridays are tinted with their own token, on by default (`highlightFriday`).
- Each day cell can show a small Gregorian day under the Hijri day (`showGregorian`, on by default).
- The system ships Hijri month names, Gregorian month names and weekday names in the three languages as constants, in the spellings used in the mockup (for example "Rabiʻ al-Awwal", "ربیع الاوّل", "रबी-उल-अव्वल"). The owner reviews the full list in Storybook; every component that prints a name also accepts it as a prop, so the app can override any spelling.

### Order of work (my call)

Two passes. First: tokens, fonts, provider, ornament and the calendar group, viewable in Storybook so the owner can confirm type, colour and spellings. Second: controls, layout and feedback. The sync to claude.ai happens once, after the second pass.

### Components

- **Foundation:** TaqweemProvider, Text, Heading, Icon (calendar, bell, search, globe, chevrons, close, sun, moon, plus moon phases).
- **Ornament:** StarRosette (eight-point star), ArchFrame, PatternBand (scallop, zigzag and arch edges), OrnamentDivider, CornerOrnament, PatternSurface (quiet geometric background).
- **Controls:** Button, IconButton, SegmentedControl, LanguageSwitcher, ThemeToggle, TextField, SearchField, Select, Switch, Checkbox, Chip.
- **Calendar:** MonthHeader (month name in the active language, year, ornament), MonthSwitcher, WeekdayRow, DayCell, MonthGrid, HijriDate (Hijri date with the Gregorian date beside it), DateBadge (arched), MoonPhase, EventMarker, EventCard, EventList, TodayCard.
- **Layout and feedback:** AppBar, BottomNav, Sheet (rises from the bottom on a phone, sits at the side on desktop), Dialog, Card, Tabs, Toast, EmptyState, Skeleton.

### Phone first

Base styles target a 360px-wide phone. Touch targets are at least 44px. At 600px and 960px the layout opens up: MonthGrid has a `density` prop, `compact` (marks under the date) and `comfortable` (event titles inside the cells) for wide screens.

### Accessibility

MonthGrid is a keyboard-navigable grid (arrow keys, Home, End). Ornament is hidden from screen readers. Motion respects the reduced-motion setting. Focus rings are visible in both themes.

### Testing and stories

Each component has Vitest tests for its behaviour and a Storybook story file covering its variants. Storybook has toolbar switches for theme and language, so any story can be viewed in all six combinations.

### Sync

After the build passes, `/design-sync` makes a new Design System artifact, private to the owner. Its sharing is never changed.

## Left to the builder

Exact drawing of each ornament, the spacing and type scales, component prop names beyond those given here, file layout inside `src/`, and final colour adjustments needed for contrast.
