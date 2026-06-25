# AGENTS.md

## Quick commands

- `npm run dev` — start dev server with hot-reload (ts-node-dev)
- `npm run build` — compile TypeScript to `dist/`
- `npm start` — run compiled JS from `dist/index.js`

No lint, typecheck, or test scripts are configured.

## Project structure

- `src/index.ts` — Express app entrypoint, mounts all routes
- `src/routes/` — route handlers
- `src/config/database.ts` — PostgreSQL connection pool (uses `pg`)

## Route mounting

Routes are prefixed with `/api/`. The health endpoint is `GET /api/health`, not `/health`.

## Environment

Required env var: `DATABASE_URL` (PostgreSQL connection string).

Copy `.env.example` to `.env` and fill in values before running.
