# Zeleni Horizont

Full-stack platform for **Zeleni Horizont** - a nursery and landscape architecture studio (B2C/B2B). This repository follows the approved `BUILD_PROMPT.md` and `FILE_TREE.md`.

> Status: **Phase 2 backend foundation** (workspace structure, shared contracts, DB schema/migrations/seed, Express API skeleton, and backend modules for auth, categories, plants, variants, uploads, orders, inquiries, dashboard, and email hooks). Frontend UI and admin pages are not implemented yet.

## Stack

- **Frontend:** React + TypeScript + Tailwind CSS + Vite (scaffolded, UI pending)
- **Backend:** Node.js + Express + TypeScript
- **Database:** SQLite for local development, PostgreSQL for production (Knex + SQL migrations)
- **Shared:** Workspace package for constants, types, and validation rules

## Prerequisites

- Node.js `>=20` (see `.nvmrc`)
- npm `>=10`

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Fill in required values. Do not commit `.env`.

3. **Run database migrations**
   ```bash
   npm run db:migrate
   ```

4. **Seed development data**
   ```bash
   npm run db:seed
   ```
   Seed data is clearly marked as development/sample data and must not be treated as real business content.

5. **Start development servers**
   ```bash
   npm run dev
   ```
   - API: `http://localhost:4000`
   - Client: `http://localhost:5173` (when frontend scaffold is started)

## Workspace Scripts

| Command | Description |
|---|---|
| `npm run dev` | Run workspace dev scripts (where present) |
| `npm run dev:server` | Run Express API in development mode |
| `npm run dev:client` | Run Vite client in development mode |
| `npm run build` | Build all workspaces |
| `npm run typecheck` | TypeScript checks across workspaces |
| `npm run test` | Run workspace tests |
| `npm run db:migrate` | Apply SQL migrations |
| `npm run db:rollback` | Roll back latest migration batch |
| `npm run db:seed` | Seed development/sample data |
| `npm run check:placeholders` | Scan for unresolved `[PLACEHOLDER_*]` and `[POTVRDITI]` markers |

## Environment Variables

See `.env.example` for the full list. Key variables:

- `DB_CLIENT` - `sqlite3` (dev) or `pg` (production)
- `DATABASE_URL` - SQLite file path or PostgreSQL connection string
- `JWT_SECRET` - secret for admin auth tokens
- `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`, `ADMIN_SEED_NAME` - initial admin bootstrap (dev only; rotate before production)
- `EMAIL_*` - email provider configuration; defaults to console provider in development
- `UPLOAD_DIR` - local upload directory (`server/uploads` in dev)

## Database

### Local development (SQLite)
- Default `DB_CLIENT=sqlite3`
- Default `DATABASE_URL=./server/data/dev.sqlite3`
- Migrations live in `server/src/db/migrations/`

### Production (PostgreSQL)
- Set `DB_CLIENT=pg`
- Set `DATABASE_URL` to a PostgreSQL connection string
- Use the same SQL migrations; verify compatibility before deployment

### Core tables (Phase 1)
- `categories`, `plants`, `plant_variants`, `plant_images`
- `orders`, `order_items`
- `inquiries`
- `admin_users`
- `schema_migrations` (migration tracking)

## API (Phase 2)

See `docs/api.md` for the endpoint summary.

- `GET /api/health` - health check + DB connectivity
- `/api/auth` - admin login, current user, logout
- `/api/categories` - public list + admin CRUD
- `/api/plants` - public catalog/detail + admin CRUD
- `/api/variants` - admin variant management
- `/api/uploads` - admin image upload and plant image records; `/uploads/*` static serving in dev
- `/api/orders` - guest checkout with transactional stock handling + admin order management/status transitions
- `/api/inquiries` - public contact/consultation submissions + admin management
- `/api/dashboard` - admin summary counts, recent activity, stock alerts

## Project Structure

See `FILE_TREE.md` for the full proposed structure and rationale.

## Truth Rules / Placeholders

This project must never invent business facts. Missing or unverified data must remain visible as `[PLACEHOLDER_*]` or `[POTVRDITI]`.

Before launch:
- Run `npm run check:placeholders`
- Resolve every `[PLACEHOLDER_*]` and `[POTVRDITI]`
- Replace sample seed content with real, verified data
- Rotate admin seed credentials

## Deployment Notes (initial)

- Frontend: static build/Vite output (public route prerendering to be added in frontend phase)
- Backend: Node/Express service with PostgreSQL in production
- Uploads: local `server/uploads` in development; production should use object storage behind the same upload abstraction
- Add security headers, HTTPS, backups, monitoring, and email provider credentials before launch

## License / Credits

Footer credit: `[PLACEHOLDER_FOOTER_CREDIT]` (do not invent; omit if not provided).
