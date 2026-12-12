# Puzzle engine design

The workspace exports coordinate and rectangular size types, along with `isCellInBounds`. A cell uses zero-based integer column and row indices. The bounds check rejects non-integer cells and invalid dimensions. A separate board mask will describe playable cells so a future board can contain holes.

## Proposed first implementation

1. Model immutable pieces and board masks. Normalize transformed piece cells to a minimum row and column of zero and sort them in a stable order. Specify the rotation and reflection conventions.
2. Validate placements against playable cells and existing occupancy. Define completion as exact coverage using each required piece according to the mode rules. Return typed outcomes to the caller.
3. Build a deterministic solver that independently enumerates legal transformed placements, deduplicates symmetries and checks complete coverage. Start with bounded backtracking using the most constrained uncovered cell. Consider exact cover if representative workloads justify it.
4. Generate a partition of the playable cells into connected pieces, or place instances from a mode-defined piece set. Retain the construction witness during generation, then have the independent solver verify exported puzzles. A witness establishes existence. A uniqueness requirement would require counting distinct solutions under the selected equivalence rules.
5. Define an explicit identifier containing a generator version, seed and canonical ruleset/configuration identity. Specify encoding and seed expansion before persisting IDs. Use deterministic PRNG and iteration order, with golden vectors for each supported generator version.
6. Measure difficulty from explicit features such as forced moves, branching and search cost. Calibrate tiers with representative puzzles and players. A bounded search that times out yields an inconclusive result and must never establish solvability or uniqueness.

Define time or search budgets before exposing solving on low-powered devices. The app can schedule work or move it off the main interaction path if profiling warrants it. Keep clocks, random inputs and platform scheduling outside domain computations.
