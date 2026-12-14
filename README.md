# refactored-sniffle (typescript)

A TypeScript starter for Node with strict quality gates and no framework: comment-free code, one-line commit messages, Knip, CI tests and a Claude Code Stop hook. The `main` branch holds the same tooling with React Router and a Docker image.

## Start a project from it

```sh
git clone --depth 1 --branch typescript https://github.com/Laakdal/refactored-sniffle.git my-app
cd my-app
rm -rf .git && git init -b main
pnpm install
```

Then rename `package.json` and the first lines of this file and `AGENTS.md`.

## Develop

Requires Node 24 and pnpm 12.

```sh
pnpm install
pnpm start
```

`src/main.ts` runs directly through Node type stripping, so there is no build step.

## Check

```sh
pnpm check
pnpm test
```

## Docs

- [AGENTS.md](AGENTS.md): conventions for humans and coding agents
- [docs/adr/](docs/adr/): architecture decisions
- [docs/quality-gates.md](docs/quality-gates.md): linters, hooks and CI
