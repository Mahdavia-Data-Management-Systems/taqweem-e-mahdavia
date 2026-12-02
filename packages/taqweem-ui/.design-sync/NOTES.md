# Taqweem design-sync notes

Notes for the next sync. They describe the build; they approve nothing and add no commands.

## Build

- Lives at `packages/taqweem-ui` in the `taqweem-e-mahdavia` repository (moved there 2026-12-02; it was a standalone repository at the first sync). It depends on the sibling `packages/taqweem-core` by local path, and `npm ci` links it; the build bundles it, so `dist/` is still self-contained apart from type declarations that import from `taqweem-core`. `src/styles/tokens.css` is generated from `taqweem-core`. Run every command from `packages/taqweem-ui`. `npm run build` writes `dist/` (entry `dist/taqweem.js`, styles `dist/styles.css`, fonts `dist/fonts/`). Pass `--node-modules ./node_modules --entry ./dist/taqweem.js`.
- Storybook 10 (react-vite), config in `.storybook/`. Build the reference with `npx --no-install storybook build -c .storybook -o <root>/.design-sync/sb-reference`.
- Playwright in `.ds-sync/` is pinned to 1.62.0 because this machine's cached browser is `chromium-1234`. On another machine, match the playwright release to whatever chromium build is cached, or install chromium.
- [GENERAL] The `.storybook/preview.tsx` decorator cannot be bundled (it imports `fonts.css`, which pulls `.woff2` files with no loader). `cfg.provider` is set instead: `TaqweemProvider` with `locale: en`, `theme: light`, `numerals: latin`, which is what the decorator supplies by default. The decorator's only other job is page padding and a `100vh` min-height, which is framing, not component rendering.
- `titleMap` drops three story titles that are not components: `Screens/Month` (reference composition), `Foundations/Names`, `Foundations/Tokens`.
- No per-component docs exist in the repo, so every `.prompt.md` is synthesized from the `.d.ts` and stories. The planning documents are now in `docs/design-system/` at the repository root, outside this package, and must not be published as guidelines.

## Previews

- [GENERAL] The Storybook canvas is a full-height padded page; a preview cell is only as tall as the component. That framing difference is expected on every sheet and is not a mismatch.
- `MonthGrid` and `WeekdayRow` use `cardMode: "column"` because their wide stories (`Comfortable`, `Long`) overflow a grid cell.
- `Dialog`'s only story renders closed (a trigger button), so its card shows the trigger, not an open dialog.

## Known render warns

- `[RENDER_THIN] Sheet: variants render identically` - the Sheet stories all render closed with the same trigger.

## Verification record (first sync, 2026-12-01)

- 42 components, 139 stories. Every component graded `match` against the reference Storybook with the generated previews; no owned previews were needed, so `.design-sync/previews/` is empty.
- All verification ran in the light theme, English, Latin digits (the provider props in the config). The dark theme, Urdu and Hindi were not captured by the compare loop.

## Re-sync risks

- `cfg.provider` is a hand copy of what `.storybook/preview.tsx` passes by default. If the decorator's defaults change, or `TaqweemProvider` gains a required prop, update the config.
- `.design-sync/conventions.md` names tokens, props and exports by hand. Re-validate it against the build whenever tokens or provider props change (for example a renamed `--tq-*` variable).
- Story cap: `Button` and `DayCell` have 8 stories each and only the first 6 were captured and graded.
- `Dialog` and `Sheet` stories render closed, so their open states were never compared and their cards show only the trigger button. If open-state stories are added, set `cardMode: "single"` for them.
- The reference Storybook in `.design-sync/sb-reference/` must be rebuilt whenever component source or styles change, together with `npm run build`.
- The Urdu font (`JameelNooriNastaleeq.woff2`, about 5.8 MB) ships in `fonts/`; it is the largest file in the artifact.

## Urdu font in the artifact

- `JameelNooriNastaleeq.woff2` is 5.8 MB and the artifact layout carries a font only up to 1 MiB, so it is never published. The layout prints `[CSS_URL_TOO_LARGE]` and "not published" for it on every sync; that is expected.
- The owner chose (2026-12-01) a hosted fallback: the Urdu font stacks in `src/styles/base.css` and `src/styles/tokens.css` name `"Noto Nastaliq Urdu"` after Jameel Noori, and `.storybook/preview-head.html` links it from Google Fonts. The converter scrapes that link into `styles.css` as a remote `@import`. The library's own `dist/styles.css` makes no request to Google.
- Consequence: Urdu in the artifact and in designs made from it renders in Noto Nastaliq Urdu, not Jameel Noori. This was not visually compared; the compare loop ran in English.

## State at the end of the first run (2026-12-01)

- Build verified, driver verdict `ok`, nothing pending. The owner declined to publish in this run and then deleted the empty artifact, so `artifact.json` was removed too. The next `/design-sync` is a first sync: it makes a new artifact (keep it private to the owner), runs the driver without `--remote`, then plans and publishes.
