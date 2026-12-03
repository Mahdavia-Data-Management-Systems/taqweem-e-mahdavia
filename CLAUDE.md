# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

The code so far is the design system in `packages/taqweem-core` and `packages/taqweem-ui`, a Hello World React Native app in `mobile/`, a Hello World Next.js site in `web/`, and Terraform in `iac/` for the Azure resources that host the site; `api/` is empty. For the empty area there are no build, lint, or test commands yet — do not assume tooling for it beyond the planned stack below; check what exists and ask the user when a choice has not been made.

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

## Mobile app (`mobile/`)

React Native 0.88 app, **Android only** (the iOS project was deleted on purpose — do not re-add it). Application ID and Kotlin package: `com.mahdavisonline.taqweem`. New architecture and Hermes are enabled. `mobile/` is the React Native project root; the native Android project is `mobile/android`. Currently a single Hello World screen in `App.tsx`; it does not use `taqweem-core` yet.

Commands (run from `mobile/`):

- `npm ci` — install
- `npm start` — Metro bundler; `npm run android` — build, install and launch on an emulator or device
- `npm test` — Jest; `npx jest -t "name"` runs one test
- `npm run typecheck`, `npm run lint`
- `./gradlew assembleDebug` from `mobile/android` — build a debug APK

Notes:

- Building or running the Android app needs JDK 17 and the Android SDK (platform 37, build tools 37.0.0, NDK 27.1.12297006; Gradle downloads missing SDK pieces on first build). On the owner's Windows machine these are installed (JDK at `C:\Program Files\Eclipse Adoptium\jdk-17*`, SDK at `%LOCALAPPDATA%\Android\Sdk`) and Node 24 is available through `fnm`; a shell opened before the install may lack `JAVA_HOME`/`ANDROID_HOME`.
- **Windows 260-character path limit:** the native (C++) build fails with `ninja: error: ... Filename longer than 260 characters` when the repo sits in a deep folder, because object file names embed the absolute path of `node_modules`. `subst` drive letters and junctions do not help (Gradle and Node resolve them back to the real path). The build works from a short path such as `C:\tq\mobile` (verified 2026-12-02: built, installed and showed Hello World on an API 37 emulator). CI on Linux is unaffected.
- **First launch of a debug build on Android 17 (API 37) asks to "find, connect to … nearby devices"** (local network access). It must be allowed, or the app cannot reach Metro and shows "Unable to load script".
- **Release:** `.github/workflows/mobile-release.yml` builds a signed app bundle and uploads it to the **internal testing track** on Google Play. It runs when a tag `mobile-v1.2.3` is pushed (or by hand with a version), and reads every secret and variable from the `prod` GitHub environment; the names are listed at the top of the workflow file. The tag gives the version name and the workflow run number gives the version code. `android/app/build.gradle` signs release builds with the upload keystore only when `ANDROID_UPLOAD_KEYSTORE_FILE` is set, and with the debug key otherwise.
- **`bundleRelease` fails on Windows at the current repo path** with the 260-character error (release object file paths are longer than debug ones; seen 2026-12-02). Debug builds work. The release build is only verified by CI on Linux.
- `jest.setup.js` mocks `react-native-safe-area-context`: the real `SafeAreaProvider` renders nothing under Jest.
- To use `taqweem-core` here, Metro must be told to watch `../packages/taqweem-core` (`watchFolders` in `metro.config.js`) because it lives outside `mobile/`.

## Website (`web/`)

Next.js 16 (App Router, TypeScript), built as a **static export** (`output: "export"` in `next.config.ts`) because it is hosted on an Azure Static Web App on the Free plan, which serves files only. Currently a single Hello World page in `src/app/page.tsx`; it does not use `taqweem-ui` yet.

Commands (run from `web/`):

- `npm ci` — install
- `npm run dev` — development server at http://localhost:3000
- `npm run build` — static export to `out/`
- `npm run typecheck`

Notes:

- **No server features:** a static export has no API routes, server actions, middleware or request-time rendering. Anything dynamic must run in the browser or come from the API.
- `public/staticwebapp.config.json` is the Static Web App's routing configuration; the build copies it to `out/`.
- There is no lint or test setup yet.
- **Deployment:** `.github/workflows/web.yml` type checks and builds on pull requests and `main`. The site is published only by `.github/workflows/prod-release.yml` (manual), which applies the infrastructure and then calls `.github/workflows/web-deploy.yml` to build `web/` and upload `web/out`. The deploy reads the deployment token from Key Vault; no GitHub secret holds it.
- When the site starts using `taqweem-ui`, `web.yml` and `web-deploy.yml` must build `packages/taqweem-ui` first.

## Infrastructure (`iac/`)

Terraform, laid out like `ishqnama-web`'s `infra/`: one folder per environment under `iac/environments/`, each with its own Terraform Cloud workspace in the `MDMS` organization (state only; Terraform runs on the GitHub runner). Today there is only `prod` (workspace `taqweem-e-mahdavia-prod`), which creates the resource group `rg-taqweem-prod`, the Static Web App `swa-taqweem-prod` that hosts `web/`, and the Key Vault `kv-taqweem-prod` holding the Static Web App's deployment token. Shared modules are in `iac/modules/azure/`. Read `iac/README.md` before changing it; it lists the one-time setup that is not in Terraform (federated credential on `sp-mdms-github`, repository and environment variables, the secret, the workspace).

Commands (run from `iac/environments/prod`):

- `terraform fmt -check -recursive ../..` — format check (`terraform fmt -recursive ../..` to fix)
- `terraform init -backend=false` then `terraform validate` — validate without a Terraform Cloud token
- `terraform providers lock -platform=linux_amd64 -platform=windows_amd64` — refresh the committed lock file after a provider version change

Notes:

- **Nothing deploys on a push.** `.github/workflows/iac.yml` only checks format and validates. `.github/workflows/prod-release.yml` (manual) applies prod by calling the reusable `.github/workflows/iac-deploy.yml`, which applies with `-auto-approve`, and then deploys the website by calling `.github/workflows/web-deploy.yml`.
- The deploy signs in to Azure with OIDC as `sp-mdms-github` and reads the repository variables `AZURE_CLIENT_ID` and `AZURE_TENANT_ID`, and from the `prod` GitHub environment the variable `AZURE_SUBSCRIPTION_ID` and the secret `TF_API_TOKEN`.
- App registrations are managed by hand in the portal, not by Terraform, as in `ishqnama-web`.

## Planned stack

Decided by the project owner:

- **Web UI:** Next.js, in `web/` (scaffolded; see above)
- **Backend API:** .NET 11, in `api/` (solution with `src/` and `tests/` inside). Top-level rather than under `web/` because the mobile app consumes it too.
- **Mobile app:** React Native, Android only, in `mobile/`

## Authentication

- The project has two user-facing interfaces — the website and the Android app — and both authenticate with **Microsoft Entra External ID**.
- This project is part of **MDMS (Mahdavia Data Management System)**. Single sign-on must work across all MDMS apps, so a user signed in to one (e.g. `ishqnama-web`, which already uses Entra External ID) is signed in to the others.
- All MDMS apps share the **same Entra External ID tenant** (confirmed by the project owner); this project registers its apps in that existing tenant.
- Consequence: do not introduce a separate identity provider, local username/password store, or a separate Entra tenant for this project. When implementing auth, check how `ishqnama-web` (sibling repo) is configured and stay consistent with it.

## Agreed conventions

- **Developer tools and supporting apps go in `tools/`** (decided by the project owner), each in its own folder `tools/<name>/` with a `README.md` saying what it does and how to run it. A Node tool is an independent npm project with its own lockfile, like every other Node project here. Do not put tools in `web/`, `mobile/`, `api/` or `packages/`, and give a tool its own CI workflow with path filters if it needs one.
- **Shared API client:** the API publishes an OpenAPI spec; generate a single TypeScript client from it for both `web/` and `mobile/` rather than hand-writing request types in each.
- **`packages/`:** home for shared TypeScript — the design system today, the generated API client later.
- **Infrastructure:** Terraform (not Bicep), in `iac/`. `.gitignore` excludes state files and all `*.tfvars` except `*.tfvars.example`; commit `.terraform.lock.hcl`.
- **No JS workspace:** packages are linked with `file:` dependencies, not pnpm/npm workspaces — React Native's Metro bundler needs extra monorepo configuration. Each Node project keeps its own lockfile; raise it with the user before introducing a workspace.
- **Node:** version 24, pinned in `.nvmrc` and used by CI.
- **Commit messages never mention Claude.** Do not add `Co-Authored-By: Claude …` trailers or "Generated with Claude Code" footers to commits or pull requests. `.githooks/commit-msg` strips any that slip in; enable it once per clone with `git config core.hooksPath .githooks`.
- **CI:** one workflow per area with path filters, so a change in one area does not build the others. `.github/workflows/design-system.yml` covers both design system packages and `.github/workflows/mobile.yml` covers the app (lint, type check, tests, debug APK build), with `.github/workflows/mobile-release.yml` for releases to Google Play. `.github/workflows/iac.yml` validates the Terraform and `.github/workflows/web.yml` builds the website; `prod-release.yml` deploys both through the reusable `iac-deploy.yml` and `web-deploy.yml`. Add an `api` workflow when that area is scaffolded.

## Intended layout

- `api/` — .NET 11 backend API
- `web/` — website code (Next.js)
- `mobile/` — React Native app (Android only)
- `packages/` — shared TypeScript for `web/` and `mobile/`: `taqweem-core`, `taqweem-ui`
- `iac/` — infrastructure as code (Terraform)
- `tools/` — developer tools and supporting apps that are kept and committed (scripts, generators, small internal apps), one folder per tool: `tools/<name>/`. Not part of what ships to users. Empty so far.
- `docs/` — documentation and planning documents (`docs/design-system/` holds the design system's spec and build plan)
- `.taqweem/` — local scratch space for one-time, throwaway files needed during development (ad-hoc scripts, sample data, temporary output). Gitignored; put such files here rather than in the source folders, and never reference anything in it from committed code. Anything worth keeping goes in `tools/` instead.
- `.github/` — GitHub configuration and CI workflows

Git does not track empty directories, so `api/` and `tools/` will not appear in a commit until they contain files.

## Context

- Remote: `https://github.com/Mahdavia-Data-Management-Systems/taqweem-e-mahdavia.git`, default branch `main`.
- The repo sits alongside sibling repositories in the same GitHub organisation (`mdms-web`, `mdms-core-infra`, `ishqnama-web`, `ishqnama-db`). They are separate repos; consult them for organisation conventions only when the user asks.
