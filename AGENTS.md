# refactored-sniffle

A language-neutral project starter. Node runs only the tooling: formatting, git hooks, the commit-message check and the Claude Code Stop hook. The project code can be in any language.

## Commands

- `pnpm check` runs every gate: Prettier and ESLint today, plus the linters, type checkers and tests the project adds. Run it before you report work as done.

The pre-commit hook runs lint-staged. CI runs `pnpm check` on every push to `main` and every pull request. A Claude Code Stop hook runs `pnpm check` when the working tree has changes, and blocks the agent once if it fails.

## Code rules

- Code is comment-free. Intent lives in names, types and tests. The why lives in an ADR. `local/no-comments` (ESLint) enforces this for JavaScript. Each added language needs its own enforcement, see `docs/quality-gates.md`. A tool directive is the one exception, and it carries a reason: `eslint-disable-next-line <rule> -- <reason>`.
- External data (API responses, env vars, request bodies, DB rows) is parsed into typed values at the boundary. Code inside the boundary trusts its types.
- Secrets, such as API tokens, live in `.env`. Every new variable gets an empty entry in `.env.example`.

## Git

- `main` takes changes only through pull requests, squash-merged after CI `check` passes. Work on a branch and open a PR.
- The PR title becomes the commit on `main`, and GitHub appends `(#id)`: `Add a health check (#12)`. Write PR titles and commit messages as one plain imperative sentence. `tools/check-commit-message.js` enforces this in `.husky/commit-msg` and on PR titles in CI.

## Skills

- Multi-file work routes through pstack `poteto-mode`. Use `/deslop` before committing and `/no-comments` before review.
- Use Matt's `tdd` for new behaviour, `diagnosing-bugs` for bugs, `codebase-design` for module seams, and `domain-modeling` when a term or decision settles.

## Agent skills

### Issue tracker

Issues live in GitHub Issues, managed through `gh`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Docs

- `docs/quality-gates.md`: read before you add a language, or add or change a lint rule, a hook or a CI job.
