# Product requirements

## Confirmed

- Android and iOS are the primary platforms. Preserve a reusable engine for a browser edition.
- Players fill a board with irregular geometric pieces. Support drag and drop, clockwise and counterclockwise rotation, reflection, valid-placement feedback, and a win condition.
- Keep the board distinct from a shared, visually gridless piece tray. Use colorful pieces with slightly rounded corners and clear feedback that also works without color.
- Support multiple board sizes and difficulty levels, reproducible procedural generation with independently verifiable solutions, hints, and offline progress.
- Use responsive layouts, smooth interaction, and accessible alternatives to dragging where practical.

## Later capabilities

Plan for multiple modes, daily challenges, local stats and leaderboards, achievements, Google Play Games Services, Apple Game Center, optional Google and Facebook sign-in, and shareable results. Future monetization may include rewarded hints, an ad-free premium experience, and in-app purchases. Localization, light and dark themes, sound, and haptics belong outside game rules. Core play works offline.

## Open decisions

- Board size and piece sets, holes, reflection rules by mode, and whether specific modes require unique solutions.
- Mode list, difficulty progression and calibration, hint allowance and behavior, daily challenge rollover and identity.
- Free and premium entitlements, reward rules, purchase restoration, and behavior when providers are unavailable.
- Launch languages, minimum supported OS and device targets, and release identifiers. Development currently uses the provisional identifier `com.ppuzzlee.app`.
- Browser release scope and offline web delivery. The current static shell export demonstrates bundling only.
