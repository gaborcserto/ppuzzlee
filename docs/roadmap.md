# Roadmap

1. **First playable slice.** Implement cell geometry and piece transformations, placement validation and completion rules with native-independent tests. Use one authored board to prove the game session and accessible select/place path. Add drag, then profile and verify the same puzzle in Android and iOS development clients.
2. **Reproducible puzzles.** Define the generator version and seed format, implement the independent solver, generate solvable puzzles, and add property tests. Measure difficulty and introduce hints under the agreed rules.
3. **Offline progression.** Persist versioned saves, test migrations and restarts, and add approved modes, daily challenge identity, local statistics and sharing.
4. **Product polish.** Validate screen readers and performance on devices, then add approved theme, sound, haptic and localization work. Decide the browser release scope and add browser E2E coverage.
5. **Optional integrations.** Validate Game Center, Google Play Games Services, sign-in and monetization in platform-specific spikes. Confirm privacy, account and store requirements before release work.
