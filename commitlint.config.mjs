// Commit messages and PR titles: `type(scope): summary`. PRs are
// squash-merged, so the PR title is what lands on main. Scopes are free but
// consistent: core, parser, wikidata, cache, content, popup, ui, manifest, ci,
// deps, release, agents.
const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', ['feat', 'fix', 'chore', 'refactor', 'test', 'docs', 'ci', 'perf']],
    'scope-case': [0],
    'subject-case': [0],
    'header-max-length': [2, 'always', 100],
    // Dependabot and release bodies carry long links.
    'body-max-line-length': [0],
    'footer-max-line-length': [0],
  },
}

export default config
