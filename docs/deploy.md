# Deploy

The server is an x86_64 host. The `image` job in `.github/workflows/ci.yml` pushes `ghcr.io/<owner>/<repo>` for `linux/amd64` after `check` passes on a push to `main` or a `v*` tag. Tags are `latest`, `sha-<short>`, and the version number for `v*` tags.

## First run on the server

1. If the repo is private, log in to GHCR with a personal access token that has the `read:packages` scope: `docker login ghcr.io`.
2. Copy `compose.yaml` and a filled-in `.env` (from `.env.example`) to the host.
3. Set `IMAGE=ghcr.io/<owner>/<repo>:latest` in `.env`.
4. Run `docker compose pull && docker compose up -d`.
5. Check the container health: `docker compose ps` shows `healthy` once `/healthz` answers.

## Open decisions

- **Updates**: either Watchtower pulls new images on its own, or a self-hosted GitHub runner on the server runs `docker compose pull && up -d` after the `image` job.
- **Reverse proxy**: join an existing reverse proxy, or add Caddy when none exists.
