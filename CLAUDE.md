# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

This repository has no commits yet. The only code is the design system in `packages/taqweem-core` and `packages/taqweem-ui`; `api/`, `web/`, `mobile/` and `iac/` are empty. Outside `packages/` there are no build, lint, or test commands yet — do not assume tooling for those areas beyond the planned stack below; check what exists and ask the user when a choice has not been made.

**Update this file as each area is scaffolded** — add its real build/lint/test commands (including how to run a single test) and architecture notes.

## Design system (`packages/`)

The Taqweem design system for this Hijri calendar app. It was copied in from a standalone repo that is no longer maintained, so **this repo is now the source of truth** — edit it here. It is two private packages, each an independent npm project with its own lockfile (no workspace):

- **`packages/taqweem-core`** — platform-neutral: design tokens, Hijri/Gregorian month and weekday names in three languages, `formatNumber`, `directionOf`, and the shared types (`Locale`, `Theme`, `CalendarDay`, …). TypeScript source, no build step, no dependency on DOM, CSS or React. Used by the web library and intended for the React Native app.
- **`packages/taqweem-ui`** — the React component library for the web (42 components, Storybook). Depends on `taqweem-core` by local path (`file:../taqweem-core`) and re-exports its names, formatter and types, so web code imports everything from `taqweem-ui`.

Read each package's `README.md` before using or changing it. The original design spec and build plan are in `docs/design-system/`.

Commands — `taqweem-ui` (run from `packages/taqweem-ui`):

- `npm ci` — install (links `../taqweem-core`)
- `npm test` — run all tests (Vitest + Testing Library, jsdom)
- `npx vitest run src/components/Button` — run one component's tests; add `-t "name"` for a single test
- `npx tsc -p tsconfig.json` — type check
- `npm run storybook` — component catalogue at http://localhost:6006 (toolbar switches theme, language, digits)
- `npm run build` — build `dist/` (JS, CJS, type declarations, `styles.css`, `fonts/`)
- `npm run index` — regenerate export files after adding a component folder

Commands — `taqweem-core` (run from `packages/taqweem-core`):

- `npm ci`, `npm test`, `npm run typecheck`
- `npx vitest run src/i18n` — run one test file or folder
- `npm run tokens` — regenerate `../taqweem-ui/src/styles/tokens.css` from `src/tokens/tokens.json`

How the pieces fit together:

- **Tokens have one source of truth: `packages/taqweem-core/src/tokens/tokens.json`.** `packages/taqweem-ui/src/styles/tokens.css` is generated from it — never edit the CSS by hand. Change the JSON, run `npm run tokens` in core, then run tests in both packages. Core's tests fail if the CSS is stale; ui's `contrast.test.ts` enforces text contrast for both themes.
- **`taqweem-ui`'s build bundles core's code** into `dist/`, but its type declarations import from `taqweem-core`, which is why core is a `dependency`. `tsconfig.build.json` sets `preserveSymlinks` so the linked core source is treated as an external library; do not remove it.
- **`web/` consumes the library by local path:** `"taqweem-ui": "file:../packages/taqweem-ui"`, and `packages/taqweem-ui` must be built (`npm run build`) before the site builds. Do not point Next.js at the library's raw source — the build adds `'use client'`, finalises the CSS and copies the fonts.
- **`mobile/` cannot use `taqweem-ui`** (it is CSS-based). The React Native app implements its own components on top of `taqweem-core`'s tokens, names, formatter and types. Token sizes are plain numbers for that reason; `shadow` and `groundGlow` are CSS strings and need checking on React Native.
- Anything platform-neutral belongs in `taqweem-core`; anything touching the DOM or CSS belongs in `taqweem-ui`.

Rules for building UI in this project:

- **Everything renders inside `TaqweemProvider`**, which sets theme (`light`/`dark`/`system`), locale and numerals. Outside it components are unstyled.
- **Three languages:** English, Urdu (right-to-left, Nastaliq) and Hindi (Devanagari). Use CSS logical properties (`margin-inline-start`, not `margin-left`) so layouts mirror in Urdu.
- **No hard-coded interface text in components** — every label, including screen-reader labels, is a prop supplied by the app in the active language.
- **Components are presentational.** The design system does no Hijri date calculation and ships no event data; the app supplies days and events as props.
- **Style with `--tq-*` CSS variables**; component classes are prefixed `tq-`. Phone-first: layouts start at 360px and open up at 600px and 960px.
- Each component lives in `packages/taqweem-ui/src/components/<Name>/` with its code, styles, tests and stories together.

## Planned stack

Decided by the project owner (no code exists yet):

- **Web UI:** Next.js, in `web/`
- **Backend API:** .NET 11, in `api/` (solution with `src/` and `tests/` inside). Top-level rather than under `web/` because the mobile app consumes it too.
- **Mobile app:** React Native, Android only, in `mobile/`

## Authentication

- The project has two user-facing interfaces — the website and the Android app — and both authenticate with **Microsoft Entra External ID**.
- This project is part of **MDMS (Mahdavia Data Management System)**. Single sign-on must work across all MDMS apps, so a user signed in to one (e.g. `ishqnama-web`, which already uses Entra External ID) is signed in to the others.
- All MDMS apps share the **same Entra External ID tenant** (confirmed by the project owner); this project registers its apps in that existing tenant.
- Consequence: do not introduce a separate identity provider, local username/password store, or a separate Entra tenant for this project. When implementing auth, check how `ishqnama-web` (sibling repo) is configured and stay consistent with it.

## Agreed conventions

- **Shared API client:** the API publishes an OpenAPI spec; generate a single TypeScript client from it for both `web/` and `mobile/` rather than hand-writing request types in each.
- **`packages/`:** home for shared TypeScript — the design system today, the generated API client later.
- **Infrastructure:** Terraform (not Bicep), in `iac/`. `.gitignore` excludes state files and all `*.tfvars` except `*.tfvars.example`; commit `.terraform.lock.hcl`.
- **No JS workspace:** packages are linked with `file:` dependencies, not pnpm/npm workspaces — React Native's Metro bundler needs extra monorepo configuration. Each Node project keeps its own lockfile; raise it with the user before introducing a workspace.
- **Node:** version 24, pinned in `.nvmrc` and used by CI.
- **Commit messages never mention Claude.** Do not add `Co-Authored-By: Claude …` trailers or "Generated with Claude Code" footers to commits or pull requests. `.githooks/commit-msg` strips any that slip in; enable it once per clone with `git config core.hooksPath .githooks`.
- **CI:** one workflow per area with path filters, so a change in one area does not build the others. `.github/workflows/design-system.yml` covers both design system packages; add `api`, `web`, `mobile` and `iac` workflows as those areas are scaffolded.

## Intended layout

- `api/` — .NET 11 backend API
- `web/` — website code (Next.js)
- `mobile/` — React Native app
- `packages/` — shared TypeScript for `web/` and `mobile/`: `taqweem-core`, `taqweem-ui`
- `iac/` — infrastructure as code (Terraform)
- `docs/` — documentation and planning documents (`docs/design-system/` holds the design system's spec and build plan)
- `.taqweem/` — local scratch space for one-time, throwaway files needed during development (ad-hoc scripts, sample data, temporary output). Gitignored; put such files here rather than in the source folders, and never reference anything in it from committed code.
- `.github/` — GitHub configuration and CI workflows

Git does not track empty directories, so `api/`, `web/`, `mobile/` and `iac/` will not appear in a commit until they contain files.

## Context

- Remote: `https://github.com/Mahdavia-Data-Management-Systems/taqweem-e-mahdavia.git`, default branch `main`.
- The repo sits alongside sibling repositories in the same GitHub organisation (`mdms-web`, `mdms-core-infra`, `ishqnama-web`, `ishqnama-db`). They are separate repos; consult them for organisation conventions only when the user asks.
