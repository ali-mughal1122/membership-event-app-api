# membership-event-app-api

NestJS 11 API for taxiterminalen (Postgres + TypeORM + JWT).

## Scripts

- `npm run start:dev` — watch mode
- `npm run build` / `npm run start:prod`
- `npm test` — unit tests
- `npm run migration:run` / `migration:revert` / `migration:generate`

## Security / ops notes

- Set `SEED_DEFAULT_ADMIN=true` and `SEED_ADMIN_PASSWORD` only for local/staging bootstrap.
- Contabo `.env` files (`/opt/taxiterminalen/stage/.env`, `/opt/taxiterminalen/prod/.env`) must include the seed keys; keep them `false` in production.
- Set `SEED_DEMO_DATA=true` only when demo seed is intended.
- Keep `DB_SYNCHRONIZE=false` outside local experimentation; use migrations.
- Swagger (`/api/docs`) is disabled when `NODE_ENV=production`.
- Health: `GET /api/health` (used by Docker HEALTHCHECK and deploy verify).
- Contact: `POST /api/contact` (throttled).
- See `deployment-step.md` for full Contabo stage/prod env templates.

## Membership payments

No payment provider is integrated yet. Subscribe creates an ACTIVE membership; admins can manage PENDING / PAYMENT_FAILED / CANCELLED statuses manually until Stripe/MobilePay is added.
