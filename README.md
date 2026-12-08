# Zeleni Horizont

Full-stack web platform for **Zeleni Horizont** (rasadnik i pejzažna arhitektura) — B2C/B2B catalog, cart/checkout, inquiries, and admin panel.

## Current state

- **App:** working full-stack app (client + server + shared contracts) with catalog, filters/search/pagination, plant details, cart/checkout, inquiry flow, and admin endpoints/pages.
- **Database:** dual-dialect Knex setup.
  - **Production / online DB:** PostgreSQL on **Neon** (project `bold-moon-91616913`, Frankfurt region) — connected via `DB_CLIENT=pg` + `DATABASE_URL` in `.env`.
  - **Local dev DB:** SQLite (`DB_CLIENT=sqlite3`, `DATABASE_URL=./server/data/dev.sqlite3`).
- **Migrations/seeds:** SQL migrations in `server/src/db/migrations/` (Postgres + SQLite variants) with a tracked `schema_migrations` table; seed scripts insert the catalog/admin dev data.
- **Repo safety:** `.env` is ignored; secrets/DB files/uploads are not intended for Git. See “Security / Git hygiene” below.

> Note: real business content still uses `[PLACEHOLDER_*]` / `[POTVRDITI]` markers where facts are not verified. Do not invent business data.

## Stack

- **Frontend:** React + TypeScript + Tailwind CSS + Vite
- **Backend:** Node.js/Bun runtime + Express + TypeScript
- **Database / ORM layer:** Knex + SQL migrations
  - `pg` for PostgreSQL (Neon)
  - `sqlite3` for local SQLite
- **Shared:** workspace package for constants, types, and validation (`@zeleni-horizont/shared`)
- **Package manager/runtime:** Bun (works in this environment). `npm` workspace scripts also exist in `package.json`, but some root scripts invoke `npm` internally.

## Prerequisites

- **Bun** (recommended in this repo/environment)
- Node.js `>=20` (see `.nvmrc`) if you prefer npm/node tooling

## Setup

1. **Install dependencies**
   ```bash
   bun install
   ```

2. **Configure environment** (do not commit secrets)
   ```bash
   # Windows PowerShell
   Copy-Item .env.example .env

   # macOS/Linux
   cp .env.example .env
   ```
   Fill in values in `.env`. Start from `.env.example` (placeholders only). Never commit real credentials.

3. **Database setup**
   - **Local SQLite (default):**
     - `DB_CLIENT=sqlite3`
     - `DATABASE_URL=./server/data/dev.sqlite3`
   - **Neon PostgreSQL (production/online):**
     - `DB_CLIENT=pg`
     - `DATABASE_URL=<your Neon Postgres connection string>` (set in `.env` or host env vars; keep secret)
     - Use the SSL settings required by Neon.

4. **Run migrations**
   ```bash
   # from repo root
   bun run --cwd server db:migrate
   ```
   (Equivalent: run the server `db:migrate` script in `server/`.)

5. **Seed data**
   ```bash
   bun run --cwd server db:seed
   ```
   Seeds the catalog (categories/plants/variants/images) and creates an admin user only when `ADMIN_SEED_*` values are set to non-placeholder values.

6. **Start the API (dev)**
   ```bash
   bun run --cwd server dev
   ```
   API default: `http://localhost:4000` (see `PORT` in `.env`).

7. **Start the client (dev)**
   ```bash
   bun run --cwd client dev
   ```
   Client default: `http://localhost:5173`.

## Useful commands (Bun)

| Command | Description |
|---|---|
| `bun install` | Install workspace dependencies |
| `bun run --cwd server dev` | Run Express API in watch/dev mode |
| `bun run --cwd client dev` | Run Vite client |
| `bun run --cwd server db:migrate` | Apply SQL migrations |
| `bun run --cwd server db:rollback` | Roll back latest migration batch |
| `bun run --cwd server db:seed` | Seed catalog/admin data |
| `bun run --cwd server typecheck` | Typecheck server |
| `bun run --cwd client typecheck` | Typecheck client |
| `bun run --cwd client build` | Build client |

> If you have `npm` installed, the root `package.json` scripts (`npm run db:migrate`, etc.) also exist, but this environment is set up to use Bun.

## Environment variables (see `.env.example`)

Key variables (names only; values/secrets belong in `.env` or host secret manager):

- **App:** `NODE_ENV`, `APP_BASE_URL`, `API_BASE_URL`, `PORT`
- **Database:** `DB_CLIENT` (`sqlite3` or `pg`), `DATABASE_URL`
- **Auth/Admin seed:** `JWT_SECRET`, `JWT_EXPIRES_IN`, `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`, `ADMIN_SEED_NAME`
- **Email:** `EMAIL_PROVIDER`, `EMAIL_FROM`, `EMAIL_TO_NURSERY`, `SMTP_*`
- **Uploads:** `UPLOAD_DIR`, `UPLOAD_MAX_FILE_SIZE_MB`
- **Analytics (optional):** `ANALYTICS_PROVIDER`, `ANALYTICS_ID`

## Database notes

- **Schema source of truth:** SQL migrations in `server/src/db/migrations/` (`001_init`, `002_category_parent`, plus down migrations; separate `.pg.sql` / `.sqlite.sql` files).
- **Core tables:** `categories`, `plants`, `plant_variants`, `plant_images`, `orders`, `order_items`, `inquiries`, `admin_users`, `schema_migrations`.
- **Neon (Postgres):** production/online DB. Set `DB_CLIENT=pg` and a Neon `DATABASE_URL` in environment variables.
- **SQLite:** local development default; DB file is stored locally and ignored by Git.

## API (summary)

- `GET /api/health` — health check + DB connectivity
- `/api/auth` — admin auth
- `/api/categories` — public list + admin CRUD
- `/api/plants` — public catalog/detail + admin CRUD
- `/api/variants` — admin variant management
- `/api/uploads` — admin uploads; `/uploads/*` static serving in dev
- `/api/orders` — checkout/orders (transactional stock handling) + admin management
- `/api/inquiries` — contact/consultation submissions + admin management
- `/api/dashboard` — admin summary

See `docs/api.md` for details.

## Security / Git hygiene

The following must **not** be committed (already covered by `.gitignore`):

- `.env`, `.env.*` (except `.env.example`)
- `.neon` (local Neon link/metadata)
- local DB files: `*.sqlite`, `*.sqlite3`, `*.db` (including `server/data/*.sqlite3`)
- uploads: `server/uploads/*` (keeps `server/uploads/.gitkeep`)
- `node_modules/`
- local admin note: `Za admin panel.txt` (and `Za admin*.txt`)

Also keep real credentials out of docs/chat/commits. Rotate any seed/dev credentials before real production use.

## Deployment (important: GitHub Pages vs full-stack)

- **GitHub Pages is static-only.** The repository URL may be served as `https://bockicc.github.io/zeleni-horizont/`, but GitHub Pages **cannot run Express/Node/Bun APIs or connect to Neon at runtime**. Without a dedicated static frontend build/deploy workflow configured for Pages, the Pages URL will typically render repository content (e.g. `README.md`) rather than the app.
- **Full-stack deployment requires a server host** (Node/Bun-compatible) for the Express API + a PostgreSQL database (Neon) with environment variables configured (`DB_CLIENT=pg`, `DATABASE_URL`, `JWT_SECRET`, etc.). The Vite client should be built (`bun run --cwd client build`) and deployed as static assets (or served by your chosen hosting setup) pointing at the deployed API (`API_BASE_URL` / client `VITE_API_BASE_URL` as configured).
- See `docs/deployment.md` for deployment notes/checklist.

## Project structure

See `FILE_TREE.md` for the full structure. Main areas:

- `client/` — React/Vite frontend
- `server/` — Express API, DB config/migrations/seeds
- `shared/` — shared types/constants/validation
- `docs/` — API/deployment/content notes

## Truth / placeholder policy

- Never invent business facts (prices, contacts, hours, claims, testimonials, stats).
- Use `[PLACEHOLDER_*]` for missing values and `[POTVRDITI]` for unverified claims.
- Before launch: resolve placeholders, replace sample/seed content with verified real data, rotate credentials, and verify deployment.
