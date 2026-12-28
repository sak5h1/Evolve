# Pharma Evolve

A React Native / Expo app for pharmaceutical GMP maturity assessments, branded by
Forge Quantum Solution.

## Getting started

```sh
npm install
npm start
```

Use the Expo CLI prompts to open the app in an iOS or Android simulator, or scan
the QR code with Expo Go. `npm run web` starts the web preview and
`npm run typecheck` checks TypeScript.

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