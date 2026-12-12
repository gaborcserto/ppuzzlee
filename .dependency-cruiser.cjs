module.exports = {
  forbidden: [
    { name: 'no-cycles', severity: 'error', from: {}, to: { circular: true } },
    {
      name: 'resolved-imports',
      severity: 'error',
      from: {},
      to: { couldNotResolve: true },
    },
    {
      name: 'engine-source-is-platform-independent',
      severity: 'error',
      from: { path: '^packages/puzzle-engine/src/' },
      to: { pathNot: '^packages/puzzle-engine/src/' },
    },
    {
      name: 'engine-consumers-use-public-export',
      severity: 'error',
      from: { pathNot: '^packages/puzzle-engine/src/' },
      to: { path: '^packages/puzzle-engine/src/(?!index\\.ts$)' },
    },
    {
      name: 'engine-consumers-use-package-name',
      severity: 'error',
      from: { pathNot: '^packages/puzzle-engine/src/' },
      to: {
        path: '^packages/puzzle-engine/src/index\\.ts$',
        dependencyTypes: ['local'],
      },
    },
  ],
  options: {
    exclude: {
      path: '^apps/mobile/(android|ios|dist|coverage|\\.expo)(/|$)|^packages/puzzle-engine/(dist|coverage)(/|$)|^apps/mobile/expo-env\\.d\\.ts$',
    },
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'apps/mobile/tsconfig.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'default'],
    },
  },
};
