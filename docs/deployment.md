# Deployment Notes

## Runtime / hosting model

Zeleni Horizont is a **full-stack app**:
- **Frontend:** Vite/React static build (`client/`)
- **Backend:** Express API (`server/`) running on Node/Bun
- **Database:** PostgreSQL on Neon in production, SQLite for local dev

### GitHub Pages (static only)
- GitHub Pages can host **static files only**.
- It **cannot** run the Express API, run migrations, or connect to Neon at runtime.
- Without a dedicated static frontend build/deploy workflow configured for Pages, `https://bockicc.github.io/zeleni-horizont/` will typically show repository content (e.g. `README.md`) instead of the running app.
- If you want Pages for the frontend only, deploy a built `client/dist` and point it to a separately hosted API (CORS/env must match).

### Full-stack deployment (required for real app)
Deploy the API to a Node/Bun-compatible host and configure environment variables (no secrets in Git):

- `DB_CLIENT=pg`
- `DATABASE_URL=<Neon Postgres connection string>`
- `JWT_SECRET=<strong secret>`
- `APP_BASE_URL=<frontend URL>`
- `API_BASE_URL=<backend URL>`
- email/upload/analytics vars as needed

Then run migrations/seeds as appropriate for the environment.

## Local development

```bash
bun install
Copy-Item .env.example .env   # PowerShell (or cp on macOS/Linux)
bun run --cwd server db:migrate
bun run --cwd server db:seed
bun run --cwd server dev
bun run --cwd client dev
```

Default local DB: SQLite (`DB_CLIENT=sqlite3`, `DATABASE_URL=./server/data/dev.sqlite3`).

## Production (Neon PostgreSQL)

- Use Neon Postgres (project currently configured: `bold-moon-91616913`, Frankfurt region).
- Set `DB_CLIENT=pg` and `DATABASE_URL` in host secret manager / environment (never commit).
- Run `bun run --cwd server db:migrate` against the production DB during deploy/release.
- Use strong `JWT_SECRET`; rotate admin seed credentials before real production use.
- Configure CORS (`APP_BASE_URL`), HTTPS, backups/monitoring in Neon/host, and email provider credentials.

## Pre-launch checklist

- [ ] Configure domain/HTTPS (`[PLACEHOLDER_DOMAIN]` where applicable)
- [ ] Set secure env vars/secrets in hosting platform (no `.env` in Git)
- [ ] Run migrations on production DB
- [ ] Verify seed/real data (replace sample/placeholder content)
- [ ] Verify email delivery
- [ ] Configure backups/monitoring
- [ ] Review CORS, rate limits, security headers
- [ ] Resolve all `[PLACEHOLDER_*]` and `[POTVRDITI]` markers
- [ ] Confirm `.env`, `.neon`, local DB files, uploads, and `Za admin panel.txt` are not tracked
