import { defineConfig } from 'oxlint'

/*
 * Guardrails: structure is enforced by tooling, not by memory, so several
 * agents can work in parallel. When a rule fires, split or move the code;
 * don't disable it. See docs/decisions.md D-004.
 *
 * Dependency direction: core ← services ← ui/messaging ← entrypoints.
 */

type Restriction = { group: string[]; message: string }

const NO_ENTRYPOINTS: Restriction = {
  group: ['**/entrypoints/**'],
  message: 'Nothing outside entrypoints/ imports from it. Move shared code to src/.',
}

const restrict = (...patterns: Restriction[]): ['error', { patterns: Restriction[] }] => [
  'error',
  { patterns },
]

type Limit = ['error', { max: number; skipBlankLines: boolean; skipComments: boolean }]

const limit = (max: number): Limit => ['error', { max, skipBlankLines: true, skipComments: true }]

const above = (...layers: string[]): Restriction => ({
  group: layers.map((layer) => `**/${layer}/**`),
  message: 'Imports only go down: core ← services ← ui/messaging ← entrypoints.',
})

export default defineConfig({
  plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'import'],
  categories: { correctness: 'error' },
  env: { browser: true, builtin: true },
  ignorePatterns: ['.output/**', '.wxt/**', '.playwright-mcp/**'],
  rules: {
    'max-lines': limit(200),
    'max-lines-per-function': limit(60),
    'no-restricted-imports': 'off',
    // Page content comes from third parties: build DOM nodes, never HTML strings.
    'no-restricted-properties': [
      'error',
      { property: 'innerHTML', message: 'Use createElement and textContent (D-008).' },
      { property: 'outerHTML', message: 'Use createElement and textContent (D-008).' },
      { property: 'insertAdjacentHTML', message: 'Use createElement and textContent (D-008).' },
    ],
  },
  overrides: [
    {
      files: ['src/core/**'],
      rules: {
        'no-restricted-imports': restrict(
          above('services', 'ui', 'messaging'),
          { group: ['wxt', 'wxt/**', '#imports'], message: 'core/ is pure: no browser APIs.' },
          NO_ENTRYPOINTS,
        ),
        'no-restricted-globals': ['error', 'chrome', 'browser', 'document', 'window', 'fetch'],
      },
    },
    {
      files: ['src/services/**'],
      rules: {
        'no-restricted-imports': restrict(above('ui', 'messaging'), NO_ENTRYPOINTS),
        'no-restricted-globals': ['error', 'document', 'window'],
      },
    },
    {
      files: ['src/ui/**', 'src/messaging/**', 'preview/**'],
      rules: { 'no-restricted-imports': restrict(NO_ENTRYPOINTS) },
    },
    {
      files: ['**/*.test.ts', 'test/**'],
      rules: {
        'max-lines': limit(300),
        'max-lines-per-function': 'off',
        'no-restricted-globals': 'off',
      },
    },
  ],
})
