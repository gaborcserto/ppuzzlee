# Architecture

## Implemented

| Location                     | Responsibility                                                       |
| ---------------------------- | -------------------------------------------------------------------- |
| `apps/mobile/app`            | Expo Router entry points for the home and new-game setup screens     |
| `apps/mobile/src/ui`         | Shared screen layout, visual tokens and setup UI components          |
| `apps/mobile/tests`          | Expo-aware app tests                                                 |
| `packages/puzzle-engine/src` | Public, dependency-free TypeScript coordinate types and bounds check |
| `.github`                    | CI, scheduled dependency auditing and update policy                  |
| `.agents/skills`             | Task-specific development guidance                                   |

The private engine workspace exposes one source entry through package exports. Its `index.ts` names the public types and function from `board-bounds.ts`. The Expo workspace declares `@ppuzzlee/puzzle-engine` as a development dependency to verify the integration boundary. Move it to runtime dependencies when production app code first imports the engine. Metro supports npm-workspace resolution. An independent browser app can use the same public package. Source exports keep local development free of a package build/watch step. Revisit publishing and compiled declarations if there is an external consumer.

## Planned boundaries

- **Puzzle engine** owns the puzzle model, transformations, board validation, game rules, generation, solving and difficulty. Keep generation and independent solution verification in distinct modules with shared domain types and rule semantics.
- **Game state** owns session transitions and derived UI state. Committed commands call engine rules. Temporary drag coordinates and animation state stay with the interaction layer.
- **Persistence** owns versioned snapshots, validation, migration, hydration and recovery. Storage adapters translate between the app schema and device or browser storage.
- **Rendering, gestures and animation** translate between cells and display coordinates. Input adapters submit semantic commands such as select, move, rotate, flip or place.
- **Navigation** composes screens and controls focus. Keep routes thin as features grow.
- **Platform integrations and monetization** sit behind app-facing capabilities when a feature needs them. The core game stays playable offline. A future adapter can expose unavailable capabilities without changing puzzle rules.
- **Localization** owns player-facing strings, formatting and bidirectional layout. The engine returns typed outcomes so the UI can translate them.

Create feature folders and adapters when callers exist. The dependency graph scans both workspaces, including unreferenced modules and tests, and rejects cycles, unresolved imports, and imports out of the engine source boundary. Consumers, including engine tests, import `@ppuzzlee/puzzle-engine` so they exercise the package export map and remain independent of its file layout. Engine implementation modules use relative imports within `src/`.

The new-game screen keeps board size and difficulty in local presentation state. Selections reset when the screen is reopened. Starting a puzzle remains unavailable until game rules and generation are implemented.

The shared UI icon tokens define sizes, stroke width, semantic colors for light and dark surfaces, and pressed opacity. Screens currently select the dark palette. They import individual Lucide icons, hide decorative icons from assistive technology, and label their owning controls.
