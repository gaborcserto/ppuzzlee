---
name: ppuzzlee-engine
description: Implement or review ppuzzlee puzzle geometry, placement rules, transformations, deterministic generation, solving, and difficulty.
---

# Puzzle engine changes

Read [engine design](../../../docs/puzzle-engine.md) for coordinate and generation conventions. Keep public input and output types explicit. Add deliberately supported API names to the package entry point and use relative imports between engine implementation modules. Use immutable canonical geometry and inject seeds through the public generator request. Keep device state, timing and UI feedback out of the result.

Verify changed rule outcomes with hand-authored cases in Vitest using the engine's public exports. Add properties for transform identity and area, and use golden generation vectors for seed compatibility. Verify generated output with the independent solver and preserve reproducible failure seeds. Distinguish an exhausted search budget from a proof that no solution exists.
