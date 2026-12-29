# Pharma Evolve

A React Native / Expo app for pharmaceutical GMP maturity assessments, branded by
Forge Quantum Solution.

## Getting started

```sh
npm install
npm start
```

`npm start` starts the JavaScript development server. It does not install or
launch Expo Go. Use `npm run android` to build and run the native app in an
Android emulator. For web, use `npm run web`; `npm run typecheck` checks
TypeScript.

## Run in the iOS Simulator (native Xcode app)

Generate the Xcode project and install its CocoaPods dependencies with:

```sh
npm run prepare:ios-native
```

Start the development server with `npm start`, then open the workspace:

```sh
open ios/PharmaEvolve.xcworkspace
```

In Xcode, select the `PharmaEvolve` scheme and an iOS Simulator destination,
then press **Run**. This builds and launches the native app in the simulator;
Expo Go is not used.

## Android release APK (when ready)

The release APK is not needed for emulator development. When ready to create
one, run:

```sh
npm run build:android-apk
```

The APK is generated at `android/app/build/outputs/apk/release/app-release.apk`.

## Project structure

- `App.tsx` is the Expo entry point and re-exports `src/App.tsx`.
- `src/screens/` contains the app's screens.
- `src/components/` contains reusable UI components.
- `src/data/` holds static assessment content and copy.
- `src/theme/` contains colors and shared styles.
- `src/types/`, `src/storage/`, and `src/utils/` hold shared types, persistence,
  and helpers.
- Navigation uses a sidebar on wide screens and a bottom tab bar on phones.

The assessment landing screen follows the supplied BPOM 2025 reference. The app
includes a five-question sample flow, assessment workspace, static results
tabs, and an interactive sample improvement roadmap. Answers and roadmap
progress are saved on the device. The full 102-question and 461-question GMP
question banks and live benchmark data are not included.