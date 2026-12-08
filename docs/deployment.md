# Deployment Notes (Phase 1)

## Environments

### Local development
- `DB_CLIENT=sqlite3`
- `DATABASE_URL=./server/data/dev.sqlite3`
- `UPLOAD_DIR=./server/uploads`
- `EMAIL_PROVIDER=console`

### Production
- `DB_CLIENT=pg`
- `DATABASE_URL=postgresql://...`
- Use managed PostgreSQL with backups enabled.
- Use object storage for uploads in production; keep the uploads service abstraction.
- Set strong `JWT_SECRET` and rotate admin seed credentials.

## Checklist

- [ ] Configure HTTPS and domain `[PLACEHOLDER_DOMAIN]`
- [ ] Set secure environment variables/secrets
- [ ] Run migrations against production DB
- [ ] Verify email provider delivery
- [ ] Configure backups and monitoring
- [ ] Review CORS, rate limits, and security headers
- [ ] Resolve all `[PLACEHOLDER_*]` and `[POTVRDITI]` markers
