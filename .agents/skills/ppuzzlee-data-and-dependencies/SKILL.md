---
name: ppuzzlee-data-and-dependencies
description: Change or review ppuzzlee persistence, SDK dependencies, native service boundaries, or privacy and security behavior.
---

# Data and dependency changes

Treat loaded snapshots as untrusted input. Validate the version and shape, migrate with deterministic functions, and handle races between hydration and writes. Keep device storage in an app adapter. Minimize player data and keep sensitive values out of the save schema and logs. Review data flows and reachable trust boundaries when adding integrations.

For a new package verify its current peers, Expo SDK alignment, platform support, license and data handling. Use the Expo version matrix for native packages, review the lockfile and permissions diff, and run the dependency audits and Expo checks. Exercise storage across a real restart when it changes. Native SDK changes also require a reconstructed development client and feature-level verification on each supported platform.

For Vite+ updates, review its bundled tool versions together. Keep the Expo-supported TypeScript compiler and verify the npm lockfile and local hooks on Windows.
