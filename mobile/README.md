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

## Releasing to Google Play

Pushing a tag named `mobile-v1.2.3` runs the **Mobile release** workflow (`.github/workflows/mobile-release.yml`). It lints and tests the app, builds a signed app bundle and uploads it to the **internal testing** track on Google Play. The tag sets the version name (`1.2.3`); the workflow run number sets the version code. The workflow can also be started by hand from the Actions tab.

```
git tag mobile-v1.2.3
git push origin mobile-v1.2.3
```

The workflow reads everything from the `prod` GitHub environment:

| Kind | Name | Value |
| --- | --- | --- |
| Secret | `ANDROID_UPLOAD_KEYSTORE_BASE64` | The upload keystore file, base64-encoded. |
| Secret | `ANDROID_UPLOAD_KEYSTORE_PASSWORD` | Password of the keystore. |
| Secret | `ANDROID_UPLOAD_KEY_PASSWORD` | Password of the key inside it. |
| Secret | `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` | JSON key of a Google Cloud service account that has been given release permission for the app in the Play Console. |
| Variable | `ANDROID_UPLOAD_KEY_ALIAS` | Alias of the key inside the keystore. |
| Variable | `PLAY_RELEASE_STATUS` | Optional. Set to `draft` until the app has passed its first review on Google Play, then delete it. |

Google Play only accepts uploads from the workflow after the app exists in the Play Console and one bundle has been uploaded by hand. For that first upload, run the workflow, download the `.aab` from the run's artifacts (the upload step of that run will fail) and upload it in the Play Console.

## Known problems on Windows

- **Release builds (`bundleRelease`) fail with the 260-character error** even where debug builds work, because their file names are longer. Release bundles are built by the workflow on Linux.

- **`Filename longer than 260 characters` during the build.** The native build puts the full path of `node_modules` into its file names, so it fails when the repository is in a deep folder. Keep the repository in a short path (for example `C:\src\taqweem-e-mahdavia`). A mapped drive letter (`subst`) does not help.
- **"Unable to load script" on first launch.** On Android 17 the debug app asks for permission to find and connect to nearby devices. Choose Allow: the app needs it to reach Metro on your computer. Metro must also be running (`npm start`).
