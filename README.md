# refactored-sniffle (general)

A language-neutral project starter with strict quality gates: comment-free code, one-line commit messages, CI and a Claude Code Stop hook. Node runs only the tooling, so the project code can be in any language.

Other branches:

- `typescript`: the same gates for a plain TypeScript project on Node.
- `main`: the same gates for a React Router app with a Docker image.

## Start a project from it

```sh
git clone --depth 1 --branch general https://github.com/Laakdal/refactored-sniffle.git my-project
cd my-project
rm -rf .git && git init -b main
pnpm install
```

Then rename `package.json` and the first lines of this file and `AGENTS.md`, and follow "Adding a language" in [docs/quality-gates.md](docs/quality-gates.md).

## Check

Requires Node 24 and pnpm 12.

```sh
pnpm check
```

## Docs

- [AGENTS.md](AGENTS.md): conventions for humans and coding agents
- [docs/adr/](docs/adr/): architecture decisions
- [docs/quality-gates.md](docs/quality-gates.md): formatters, hooks, CI and how to add a language
