# Development and engineering standards

## Toolchain

Use the Node version in `.nvmrc` and npm 12.2.2. Run `npm ci` at the repository root. The lockfile covers both workspaces and the local Vite+ CLI. CI installs its pinned npm CLI under `RUNNER_TEMP` and adds it to the job's PATH.

npm 12 can report a blocked `@parcel/watcher` install script. On Windows and CI's Linux runner the dependency tree supplies platform binaries. Review the dependency and platform if a machine needs to compile the watcher from source.

The scoped `css-what` override addresses selector parser advisories in the `react-native-svg` dependency tree. It crosses the range declared by `css-select`; revisit it when an upstream compatible fix is available, and verify SVG CSS parsing if the app starts using that entry point.

To exercise both GitHub Actions workflows locally, install [act](https://nektosact.com/) and start Docker, then run from the repository root:

```sh
act workflow_dispatch -W .github/workflows/ci.yml -P ubuntu-latest=node:24-bookworm --container-architecture linux/amd64
act workflow_dispatch -W .github/workflows/dependency-audit.yml -P ubuntu-latest=node:24-bookworm --container-architecture linux/amd64
```

These commands use fresh job containers and run the pinned npm bootstrap, audit, cache action and remaining workflow steps. act copies the local checkout instead of reproducing GitHub's checkout and uses its own cache service; a hosted run is still needed to verify GitHub's runner and cache behavior.

| Command                | Purpose                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `npm run web`          | Start the browser shell                                                             |
| `npm run android`      | Generate/build and install an Android development client                            |
| `npm run ios`          | Generate/build and install an iOS development client on macOS                       |
| `npm start`            | Start Metro for an existing development client                                      |
| `npm run format`       | Format source and supported documents with Oxfmt                                    |
| `npm run lint`         | Run type-aware Oxlint and dependency graph checks                                   |
| `npm run typecheck`    | Run strict TypeScript in both workspaces and the root tooling config                |
| `npm run test:engine`  | Run Vitest for the engine with local task caching                                   |
| `npm run test:mobile`  | Run the Jest Expo suite                                                             |
| `npm run verify`       | Run formatting, lint and boundaries, types, tests, Expo checks and platform exports |
| `npm run build`        | Export JavaScript and assets to `apps/mobile/dist`                                  |
| `npm audit --omit=dev` | Check advisories for production dependencies                                        |
| `npm audit`            | Check advisories for the full dependency tree                                       |

Install Android Studio, a JDK, the SDK and an emulator or use a connected Android device. On macOS, install compatible Xcode and its simulator and native build prerequisites. Generated native directories are gitignored. Keep durable native configuration in Expo app config or config plugins. The initial local workflow needs no EAS account. [Expo development environment](https://docs.expo.dev/get-started/set-up-your-environment/)

## Changes and review

- Keep rules in the engine, native behavior in the app, and package entry points small. Use strict types, explicit failure outcomes, descriptive names and short functions. Refactor at natural domain boundaries when complexity grows.
- Vite+ runs Oxfmt and type-aware Oxlint. Source rules reject TypeScript suppression directives and cap complexity, nesting and function length. The dependency graph checks cycles and boundary violations. Expo-supported `tsc --noEmit` supplies compiler diagnostics.
- Choose behavior-focused tests based on risk and the affected contract. Include failures and boundaries when they matter, and avoid redundant assertions. Follow the [testing strategy](testing.md) for test design and platform evidence.
- `npm ci` installs the Vite+ dispatcher in Git checkouts. Pre-commit validates staged content. Run `npm run format` and restage any formatting changes. Stage whole files for the first commit because Vite+ cannot safely restore unstaged hunks without a HEAD commit. The commit-msg hook validates Conventional Commits such as `feat(engine): model piece orientation`.
- `npm run verify` runs the Vite+ task graph with caching disabled. Engine tests use the local task cache during ordinary development. Expo compatibility checks, exports, and the mobile suite run directly on each invocation. CI runs the same verification on Linux. Actions are pinned by commit. Dependency audits run in CI and weekly. Review Expo updates as a compatible set and inspect the lockfile diff and dependency lifecycle changes. Review advisory reachability before changing versions.
- Keep credentials, signing files and tokens out of source, logs and public Expo variables. Review native permissions and data handling before adding an SDK. Document decisions beside the code they affect.

## Source conventions

- Name owned source directories and files in kebab-case. Use PascalCase for React components and types, and camelCase for functions, hooks and values. Follow Expo Router's filename grammar in `app/`. Use the test suffix supported by the owning workspace.
- Keep screen composition in routes and feature-owned behavior under `apps/mobile/src` when the feature needs multiple files. Organize engine implementation by puzzle responsibility. Keep cohesive types, constants, styles and helpers with their owner. Extract code when it clarifies a responsibility or gives existing callers a shared implementation.
- Use explicit named exports from implementation modules and type-only imports and re-exports for type references. Use the framework-required default export in Expo routes and tool configurations. Add an `index.ts` when it defines a consumed public API. List the exported names directly and use relative imports between private modules. Use package names across workspace boundaries.
- Order maintained modules as imports, types, constants and static styles, supporting declarations, then primary implementation. Keep related React state and refs, derived values, effects, and handlers grouped before the render. Preserve import side effects and hook execution order. Use blank lines between distinct phases and braces for control flow.
- Oxlint enforces named exports in implementation modules, kebab-case TypeScript filenames outside the route tree, type-only syntax, braced control flow, and bans on deprecated APIs and focused tests. It caps cyclomatic complexity at 10, nesting at 3, positional parameters at 4 and function bodies at 80 counted lines. Review directory names, intentional entry points, declaration order and cohesion in context. Keep meaningful work together when approaching a limit.

## Engineering references

Angular Weather App supplied the primary model for npm workspace commands, strict TypeScript, named readability rules, verification skills and pinned CI with scheduled audits. NextPress supplied patterns for keeping decisions discoverable and using behavior-focused integration tests. Movie Explorer reinforced semantic accessibility and targeted verification. ReCode and its skills catalog reinforced small skills, explicit dependency boundaries, and distinguishing observed checks from recommendations. Framework-specific rules, infrastructure and deployment workflows were omitted.
