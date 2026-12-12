# ppuzzlee agent instructions

ppuzzlee is an offline-first Android and iOS logic puzzle game. Use the lowercase product name. See [product requirements](docs/product.md) for phase scope and unresolved decisions.

- Keep routine in-scope work moving. Preserve existing edits and run focused checks as you work. Ask before an irreversible change, a material product or scope decision, external publication, or introducing account, billing, advertising or telemetry behavior.
- Keep the engine deterministic and portable. Respect the package boundaries in [architecture](docs/architecture.md) and add a dependency only when a current caller needs it. Use [technology decisions](docs/technology.md) when changing SDK versions.
- Follow the [source conventions](docs/development.md#source-conventions) for naming, declaration order and public entry points.
- Use the project-local Vite+ scripts and npm lockfile. Keep Expo and Metro as the app entry points. Run `npm run verify` for handoff and report any check you could only perform on a different platform. Follow the [development guide](docs/development.md) for hook setup.
- Keep docs aligned with shipped behavior. Put decisions in the relevant design or decision document. Use Conventional Commits and wait for explicit approval before committing or pushing.

| Task                                                                  | Skill                                                                                    |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Rules, transformations, generator, solver, difficulty                 | [ppuzzlee-engine](.agents/skills/ppuzzlee-engine/SKILL.md)                               |
| React Native screens, input, accessibility, rendering and performance | [ppuzzlee-mobile](.agents/skills/ppuzzlee-mobile/SKILL.md)                               |
| TypeScript changes, engineering workflow, tests and verification      | [ppuzzlee-verification](.agents/skills/ppuzzlee-verification/SKILL.md)                   |
| Persistence, native SDKs, dependencies, security and privacy          | [ppuzzlee-data-and-dependencies](.agents/skills/ppuzzlee-data-and-dependencies/SKILL.md) |
