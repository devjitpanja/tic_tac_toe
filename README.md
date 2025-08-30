# Tic Tac Toe — Game Documentation

## Overview

A classic 3x3 Tic Tac Toe game built with React Native. Single-device play where two players alternate turns (X and O). The UI uses image assets in `assets/icons/` and custom fonts from `assets/fonts/`.

## Gameplay (How to play)

- Players take turns tapping an empty cell to place their mark (X or O).
- The first player to align three of their marks vertically, horizontally, or diagonally wins.
- If all nine cells are filled without a winning line, the game ends in a draw.
- Use the in-app restart control to reset the board and start a new round.

## Controls

- Mobile / touch: tap an empty cell.
- Emulator / desktop: click an empty cell.
- Restart: use the on-screen restart button (if available in the UI).

## Game rules (quick)

- Two players alternate turns.
- A cell can be played only once per round.
- Win condition: 3 same marks in a row (horizontal, vertical, diagonal).
- Draw: board full and no winner.

## Files & Assets (where to look)

- `src/App.tsx` — game entry, board rendering, turn management and win/draw logic.
- `src/components/Icons.tsx` — icon components that render X, O and other UI icons.
- `assets/icons/` — image assets used by the game (e.g., `cross.png`, `circle.png`, `rec.png`).
- `assets/fonts/` — custom fonts used by the UI.
- `__tests__/App.test.tsx` — test(s) related to the app UI (if present).

## Run (Windows)

1. Install dependencies from the project root:

```powershell
npm install
# or
yarn
```

2. Start Metro bundler:

```powershell
npm start
# or
yarn start
```

3. Run on Android (Windows):

```powershell
npx react-native run-android
# or
npm run android
# or
yarn android
```

Notes: iOS builds require macOS and Xcode; on Windows use Android emulators or physical Android devices.

## Tests

Run unit tests with:

```powershell
npm test
# or
yarn test
```

## Troubleshooting

- Icons or fonts not appearing: ensure assets are linked. React Native autolinking generally handles this; for iOS run `cd ios; pod install; cd ..` on macOS.
- Android build errors: check `local.properties` points to a valid Android SDK path (this file should not be committed).
- If the Metro cache causes stale builds, try:

```powershell
npm start -- --reset-cache
# or
react-native start --reset-cache
```

## Customization & Extensibility

- Change board size or rules: edit `src/App.tsx` where the board state and win detection are implemented.
- Replace artwork: swap files in `assets/icons/` and update `src/components/Icons.tsx` as needed.
- Add AI/opponent: implement a move-selection algorithm and optionally expose single-player mode in the UI.

## Contributing

- Fork and open a PR with focused changes.
- Add tests for any changed game logic in `__tests__/`.

## License

Add a `LICENSE` file to the repo root to specify project licensing.

---

This document focuses only on the game itself. If you want, I can also update the project `README.md` or create a short `README.md` replacement that links to this `GAME_DOC.md`.
