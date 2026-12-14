# Comment-free code

Source files carry no comments. Intent lives in names, types and tests, and the reasons behind decisions live in ADRs, where they are found and kept current. Comments drift from the code and carry no check that they are still true. A custom ESLint rule (`tools/eslint-no-comments.js`) enforces this for JavaScript. It runs in the pre-commit hook through lint-staged and in CI through `pnpm check`. Each language a project adds needs its own enforcement, wired into `pnpm check`.

## Consequences

Tool directives stay allowed, because tools read them: `eslint-disable` with a `-- reason`, and the equivalent directive of each added linter or type checker. A rule that needs a long explanation means the code should change shape, or the decision belongs in an ADR.
