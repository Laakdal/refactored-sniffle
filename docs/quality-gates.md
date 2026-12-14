# Quality gates

Every rule this project cares about is enforced by a tool. A rule that lives only in prose gets broken.

| Layer        | Tool                                                                                 | Runs                          | Catches                                       |
| ------------ | ------------------------------------------------------------------------------------ | ----------------------------- | --------------------------------------------- |
| Format       | Prettier                                                                             | lint-staged, `pnpm check`, CI | Formatting drift                              |
| Lint         | ESLint (`typescript-eslint` strict type-checked, `react-hooks`, `local/no-comments`) | lint-staged, `pnpm check`, CI | Unsafe types, hook misuse, comments           |
| CSS lint     | `tools/check-css-comments.js`                                                        | `pnpm lint`, CI               | Comments in CSS                               |
| Types        | `tsc` with `strict`, `noUncheckedIndexedAccess`                                      | pre-commit, `pnpm check`, CI  | Type errors                                   |
| Dead code    | Knip                                                                                 | `pnpm check`, CI              | Unused files, exports, dependencies           |
| Build        | `react-router build`                                                                 | CI                            | Bundling and route errors                     |
| Tests        | Vitest                                                                               | `pnpm test`, CI               | Behaviour regressions                         |
| Agent finish | `tools/stop-check.js` via `.claude/settings.json`                                    | Claude Code Stop, dirty tree  | Agents reporting done with a red `pnpm check` |
| Dependencies | Dependabot                                                                           | weekly                        | Outdated npm packages, actions, base image    |

## Gates

A gate blocks progress until it passes.

- **Pre-commit** (`.husky/pre-commit`): lint-staged on staged files, then `pnpm typecheck`.
- **Commit message** (`.husky/commit-msg`, and the PR title in CI): one plain sentence on one line, without a type prefix. Both run `tools/check-commit-message.js`.
- **`main` ruleset** (GitHub): changes arrive only through squash-merged PRs with a green `check`. Force-pushes and deletion are blocked. The squash commit is the PR title plus `(#id)`, with an empty body.
- **CI** (`.github/workflows/ci.yml`): `pnpm check`, `pnpm build` and `pnpm test` on every push to `main` and every pull request. The `image` job needs `check`, so a red `check` publishes no image. The `main` ruleset requires the `check` job.
- **Stop hook** (`.claude/settings.json`, `tools/stop-check.js`): when Claude Code tries to finish and the working tree has changes, it runs `pnpm check`. A failure blocks the stop once and shows the output to the agent. If `pnpm check` still fails on the retry, the hook warns the user and lets the agent stop.

## Adding a rule

Prove that every new rule fails. Plant a violation, see the gate go red, then remove the violation.
