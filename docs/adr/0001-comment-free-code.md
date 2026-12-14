# Comment-free code

Source files carry no comments. Intent lives in names, types and tests, and the reasons behind decisions live in ADRs, where they are found and kept current. Comments drift from the code and carry no check that they are still true. A custom ESLint rule (`tools/eslint-no-comments.js`) and a CSS scan (`tools/check-css-comments.js`) enforce this. Both run in the pre-commit hook through lint-staged and in CI through `pnpm check`.

## Consequences

Tool directives stay allowed, because tools read them: `eslint-disable` with a `-- reason`, `@ts-expect-error` with a description, `@vitest-environment`, and triple-slash references. A rule that needs a long explanation means the code should change shape, or the decision belongs in an ADR.
