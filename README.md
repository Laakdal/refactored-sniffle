# refactored-sniffle

A React Router starter with strict quality gates: comment-free code, one-line commit messages, Knip, CI tests and a Claude Code Stop hook. It builds a Docker image for a self-hosted server.

## Start a project from it

```sh
git clone --depth 1 https://github.com/Laakdal/refactored-sniffle.git my-app
cd my-app
rm -rf .git && git init
pnpm install
```

Then rename `package.json`, the title in `app/routes/home.tsx`, the image name in `compose.yaml`, and the first lines of this file and `AGENTS.md`.

## Develop

Requires Node 24 and pnpm 12.

```sh
pnpm install
pnpm dev
```

The app runs at http://localhost:5173.

## Check

```sh
pnpm check
pnpm build
pnpm test
```

## Docs

- [AGENTS.md](AGENTS.md): conventions for humans and coding agents
- [docs/adr/](docs/adr/): architecture decisions
- [docs/quality-gates.md](docs/quality-gates.md): linters, hooks and CI
- [docs/deploy.md](docs/deploy.md): self-hosted deployment
