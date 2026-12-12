---
name: ppuzzlee-verification
description: Develop and verify ppuzzlee TypeScript changes, behavior tests, engineering tooling, and handoff evidence.
---

# Verification

Find the owning workspace and its normal entry point. Review changed files for responsibility, declaration order, and dependency direction using the [source conventions](../../../docs/development.md#source-conventions). Move code by responsibility when a lint limit exposes mixed concerns.

Use [testing strategy](../../../docs/testing.md) to choose tests by behavior and risk. Review complete changed files and affected callers, and resolve in-scope defects. Use Vite+ for static checks and engine tests, and Jest Expo for mobile components. Run focused checks while working and the uncached verification graph for handoff. Report actual results and distinguish Metro exports from native builds and on-device behavior. See the [development guide](../../../docs/development.md) for commands.
