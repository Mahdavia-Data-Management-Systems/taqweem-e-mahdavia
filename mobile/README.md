# Taqweem mobile app

The React Native app for Taqweem. Android only: there is no iOS project.

- Application ID and package: `com.mahdavisonline.taqweem`
- React Native 0.88, new architecture and Hermes enabled
- The home screen is `App.tsx`; the native Android project is in `android/`

## What you need

- Node 24 (see `.nvmrc` at the root of the repository)
- JDK 17
- Android Studio, or the Android command-line tools, with SDK platform 37, build tools 37.0.0 and NDK 27.1.12297006
- `ANDROID_HOME` set to the SDK folder, and an emulator running or a device connected

The React Native guide covers the full setup: https://reactnative.dev/docs/set-up-your-environment

## Commands

Run these from `mobile/`.

| Command | What it does |
|---|---|
| `npm ci` | Installs dependencies. |
| `npm start` | Starts Metro, the JavaScript bundler. |
| `npm run android` | Builds the debug app and installs it on the emulator or device. |
| `npm test` | Runs the tests (Jest). `npx jest -t "name"` runs one test. |
| `npm run typecheck` | Type-checks the code. |
| `npm run lint` | Lints the code. |

To build a debug APK without installing it, run `./gradlew assembleDebug` from `mobile/android` (`gradlew.bat` on Windows). The APK is written to `android/app/build/outputs/apk/debug/`.

## Known problems on Windows

- **`Filename longer than 260 characters` during the build.** The native build puts the full path of `node_modules` into its file names, so it fails when the repository is in a deep folder. Keep the repository in a short path (for example `C:\src\taqweem-e-mahdavia`). A mapped drive letter (`subst`) does not help.
- **"Unable to load script" on first launch.** On Android 17 the debug app asks for permission to find and connect to nearby devices. Choose Allow: the app needs it to reach Metro on your computer. Metro must also be running (`npm start`).
