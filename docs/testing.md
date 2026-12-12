# Testing strategy

## Current checks

Vitest checks that the public engine utility accepts valid boundary cells and rejects invalid positions and dimensions. Jest Expo and React Native Testing Library exercise navigation between home and setup, selection state and the unavailable start action. A second mobile test verifies the public engine package resolves in Expo's test environment. Strict TypeScript and the dependency graph enforce the engine boundary. Platform exports check Metro bundle compilation for Android, iOS, and web.

## Add tests alongside behavior

The Expo Router component test could not initialize under Vitest even with Vitest globals enabled. Router's testing library uses Jest's mock API during import. Jest Expo supplies that API and Expo's native transforms, so it remains the mobile test runner.

Choose tests for behavior, contracts, accessibility, realistic failures and regression risk. Use the smallest level that exercises the risk, and extend an existing test when it already owns the scenario. Prefer representative boundaries and deterministic inputs. Assert observable outcomes and use mock calls when the call itself is part of the contract. Avoid tests of static styling, trivial wrappers, implementation details or guarantees already covered at the same level. Keep distinct integration, security, persistence and accessibility evidence when consolidating tests. Isolate mutable state and restore mocks, timers and resources even after failure. Coverage helps find untested risk and does not determine test value.

| Layer                  | Coverage and planned tool                                                                                                                                                                                                              |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Engine units           | Vitest through Vite+. Cover transformations, bounds, collisions, exact coverage and typed invalid outcomes.                                                                                                                            |
| Engine properties      | Add fast-check with generation. Check rotation round trips, reflection involution, area and connectivity, deterministic seeds, independent solver acceptance, and replay using a recorded failing seed/path.                           |
| State and persistence  | Test semantic commands and save/restore across versions with a fake adapter. Cover delayed hydration, corrupt snapshots, retry ordering and app restarts using a real native adapter in integration or E2E tests.                      |
| Components and routing | Extend Jest Expo and React Native Testing Library with semantic queries. Check focus, controls, announcements, reduced motion and empty/error states.                                                                                  |
| Gestures               | Drive semantic placement commands in component tests and use a native run for hit testing, drag cancellation, snap behavior and reordering. Keep worklet mocks limited to adapter behavior.                                            |
| Native end-to-end      | Prefer Maestro for store-like Android and iOS smoke journeys, including completing a puzzle, restoring it offline and using drag alternatives. Verify complex gesture automation on both platforms before choosing additional tooling. |
| Web end-to-end         | Add Playwright with the first supported browser flow. Cover keyboard input, pointers, focus and a narrow viewport. Run automated accessibility checks alongside manual review.                                                         |

Keep a small corpus of reproducible solved and unsolved cases. Exercise the solver against hand-authored fixtures as well as generator output. Use physical devices for screen readers, haptics, and performance under realistic gesture input. [Expo unit testing](https://docs.expo.dev/develop/unit-testing/) · [Maestro](https://docs.maestro.dev/) · [Playwright](https://playwright.dev/docs/intro) · [fast-check](https://fast-check.dev/docs/introduction/)
