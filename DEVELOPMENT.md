# Bridgetask — Development notes

This project is a scaffold intended to recreate the BridgeTask application.

Local development

1. Install dependencies

   npm install

2. Generate Prisma client

   npx prisma generate

3. Run migrations (creates a SQLite dev DB)

   npx prisma migrate dev --name init

4. Run dev server

   npm run dev

Switching to Postgres / Supabase

- Update DATABASE_URL in .env to your Postgres connection string.
- Run `npx prisma migrate deploy` or `npx prisma migrate dev` depending on environment.

Next steps (recommended)
- Add authentication (magic link) — Supabase is recommended for quick setup.
- Implement the full posting, applying, hiring, and rating UI and APIs.
- Add Stripe integration when ready for real payments.
