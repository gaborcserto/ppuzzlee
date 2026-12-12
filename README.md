# ppuzzlee

ppuzzlee is an offline-first spatial logic puzzle game for Android and iOS. The app includes a home screen and a new-game setup preview, a portable TypeScript engine workspace, and a web export. Starting a puzzle is planned in the [roadmap](docs/roadmap.md).

## Start developing

Use Node.js 24.22.2 and npm 12.2.2.

```sh
npm ci
npm run web
```

For native development, build a local client with `npm run android` or `npm run ios`. Use `npm start` to connect an installed development client to Metro. See the [development guide](docs/development.md) for SDK requirements.

Run `npm run verify` for the full check graph. The lockfile provides the project-local Vite+ CLI. Expo and Metro serve and bundle the app.

## Documentation

- [Product requirements](docs/product.md)
- [Architecture](docs/architecture.md) and [puzzle engine design](docs/puzzle-engine.md)
- [Technology decisions](docs/technology.md)
- [Development setup and engineering standards](docs/development.md)
- [Testing strategy](docs/testing.md)
- [Accessibility and performance](docs/accessibility.md)
- [Roadmap](docs/roadmap.md)
- [Agent instructions](AGENTS.md)
