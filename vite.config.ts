import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    singleQuote: true,
    trailingComma: 'all',
    sortPackageJson: false,
    ignorePatterns: ['package-lock.json'],
  },
  lint: {
    plugins: ['typescript', 'react', 'import', 'unicorn', 'vitest', 'jest'],
    env: { node: true },
    ignorePatterns: ['**/expo-env.d.ts'],
    options: {
      typeAware: true,
      typeCheck: false,
      reportUnusedDisableDirectives: 'error',
      respectEslintDisableDirectives: false,
    },
    rules: {
      'typescript/ban-ts-comment': [
        'error',
        { 'ts-expect-error': true, 'ts-ignore': true, 'ts-nocheck': true },
      ],
      'typescript/consistent-type-imports': 'error',
      'typescript/consistent-type-exports': 'error',
      'typescript/no-import-type-side-effects': 'error',
      'typescript/no-deprecated': 'error',
      'typescript/no-explicit-any': 'error',
      'typescript/no-floating-promises': 'error',
      'typescript/no-unsafe-argument': 'error',
      'typescript/no-unsafe-assignment': 'error',
      'typescript/no-unsafe-call': 'error',
      'typescript/no-unsafe-member-access': 'error',
      'typescript/no-unsafe-return': 'error',
    },
    overrides: [
      {
        files: ['{apps,packages}/**/*.{ts,tsx}'],
        rules: {
          'eslint/no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  regex: '(^@ppuzzlee/puzzle-engine/|^\\.{1,2}/(.*/)?puzzle-engine(/|$))',
                  message: 'Import from the public @ppuzzlee/puzzle-engine package entry point.',
                },
              ],
            },
          ],
        },
      },
      {
        files: ['apps/mobile/**/*.{ts,tsx}'],
        rules: {
          'react/rules-of-hooks': 'error',
          'react/exhaustive-deps': 'error',
        },
      },
      {
        files: ['apps/mobile/src/**/*.{ts,tsx}', 'packages/*/src/**/*.{ts,tsx}'],
        rules: { 'import/no-default-export': 'error' },
      },
      {
        files: ['{apps,packages}/**/*.{ts,tsx}'],
        excludeFiles: ['apps/mobile/app/**'],
        rules: { 'unicorn/filename-case': ['error', { case: 'kebabCase' }] },
      },
      {
        files: ['apps/mobile/tests/**/*.{ts,tsx}'],
        rules: { 'jest/no-focused-tests': 'error' },
      },
      {
        files: ['packages/puzzle-engine/tests/**/*.ts'],
        rules: { 'vitest/no-focused-tests': 'error' },
      },
      {
        files: ['{apps,packages}/**/*.{ts,tsx}'],
        rules: {
          'eslint/curly': ['error', 'all'],
          'eslint/complexity': ['error', 10],
          'eslint/max-depth': ['error', 3],
          'eslint/max-params': ['error', 4],
          'eslint/max-lines-per-function': [
            'error',
            { max: 80, skipBlankLines: true, skipComments: true },
          ],
        },
      },
    ],
  },
  test: {
    environment: 'node',
    include: ['packages/puzzle-engine/tests/**/*.test.ts'],
  },
  run: {
    tasks: {
      'engine-tests': {
        command: 'vp test --run',
        cache: { env: ['CI'] },
      },
      'verify-project': {
        dependsOn: [
          'static-checks',
          'lint:boundaries',
          '@ppuzzlee/mobile#typecheck',
          '@ppuzzlee/puzzle-engine#typecheck',
          'typecheck:tooling',
          'engine-tests',
          '@ppuzzlee/mobile#test',
        ],
        command: 'vp run @ppuzzlee/mobile#verify:expo && vp run @ppuzzlee/mobile#build',
        cache: false,
      },
    },
  },
  staged: {
    '*.{js,mjs,cjs,ts,tsx}': 'vp check --deny-warnings',
    '*.{json,md,yaml,yml}': 'vp fmt --check --no-error-on-unmatched-pattern',
  },
});
