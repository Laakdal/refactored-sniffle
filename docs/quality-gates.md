# Quality gates

Every rule this project cares about is enforced by a tool. A rule that lives only in prose gets broken.

| Layer          | Tool                                              | Runs                          | Catches                                       |
| -------------- | ------------------------------------------------- | ----------------------------- | --------------------------------------------- |
| Format         | Prettier                                          | lint-staged, `pnpm check`, CI | Formatting drift in Markdown, YAML, JSON, JS  |
| Lint           | ESLint (`local/no-comments`)                      | lint-staged, `pnpm check`, CI | Comments and unsafe patterns in JavaScript    |
| Commit message | `tools/check-commit-message.js`                   | commit-msg hook, CI           | Multi-line messages and type prefixes         |
| Agent finish   | `tools/stop-check.js` via `.claude/settings.json` | Claude Code Stop, dirty tree  | Agents reporting done with a red `pnpm check` |
| Dependencies   | Dependabot                                        | weekly                        | Outdated npm packages and actions             |

## Gates

A gate blocks progress until it passes.

- **Pre-commit** (`.husky/pre-commit`): lint-staged on staged files.
- **Commit message** (`.husky/commit-msg`, and the PR title in CI): one plain sentence on one line, without a type prefix. Both run `tools/check-commit-message.js`.
- **`main` ruleset** (GitHub): changes arrive only through squash-merged PRs with a green `check`. Force-pushes and deletion are blocked. The squash commit is the PR title plus `(#id)`, with an empty body.
- **CI** (`.github/workflows/ci.yml`): `pnpm check` on every push to `main` and every pull request. The `main` ruleset requires the `check` job.
- **Stop hook** (`.claude/settings.json`, `tools/stop-check.js`): when Claude Code tries to finish and the working tree has changes, it runs `pnpm check`. A failure blocks the stop once and shows the output to the agent. If `pnpm check` still fails on the retry, the hook warns the user and lets the agent stop.

## Adding a language

`pnpm check` is the one entry point for every gate. When a project picks a language:

1. Add its formatter, linter, type checker and tests to the `check` script in `package.json`, so CI and the Stop hook run them.
2. Add a lint-staged entry for its file extensions in `.lintstagedrc.json`.
3. Add its toolchain setup step to the `check` job in `.github/workflows/ci.yml`, before `pnpm check`.
4. Add its package ecosystem to `.github/dependabot.yml`.
5. Enforce the comment-free rule with that language's linter, and list the allowed directives in `docs/adr/0001-comment-free-code.md`.

## Adding a rule

Prove that every new rule fails. Plant a violation, see the gate go red, then remove the violation.
