# CampusFlow deployment guide

## Required services

CampusFlow uses Convex for data and Clerk for identity. Vercel hosts the Next.js application.

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Run `npm ci`.
3. Run `npx convex dev` and use the generated local URL while developing.
4. Run `npm run dev`.

## Production configuration

1. Authenticate with Convex and create a production deployment with `npx convex deploy`.
2. Configure the Clerk JWT template named `convex` and set `CLERK_JWT_ISSUER_DOMAIN` to the real issuer domain.
3. Add the production Convex URL, Clerk publishable key, Clerk secret key, and JWT issuer domain to Vercel environment variables.
4. Deploy the repository from the `feature/campusflow-event-management` branch after choosing the intended GitHub remote.
5. Configure the first-admin Convex variable on the target deployment, then provision through `/admin`. Set exactly one of `CAMPUSFLOW_FIRST_SUPER_ADMIN_CLERK_USER_ID` (recommended) or `CAMPUSFLOW_FIRST_SUPER_ADMIN_EMAIL`; never use a client-side flag or hardcoded credential. See [SETUP.md](SETUP.md) for the exact command.
6. Verify Clerk callbacks, `/sign-in`, `/admin` protection, event creation, publication, registration, capacity limits, and participant access in the production deployment.

## Post-deployment acceptance checklist

- Create categories, then create and publish an event assigned to a category.
- Verify public search, type/category filters, sorting, pagination, event details, deadline enforcement, and capacity enforcement.
- Register once, save the private lookup token, verify lookup, and verify a duplicate registration is rejected.
- Create and publish an announcement, then verify it appears on the homepage and `/announcements`.
- Verify participant approval/rejection/cancellation/attendance changes and download the CSV report.
- Verify event edit, unpublish, cancel, archive, and safe-delete behavior.
- Review `/admin/activity` and `/admin/settings` after administrative changes.

## Secrets and repository safety

Never commit `.env.local`, Clerk secret keys, Convex deployment credentials, or generated local deployment state. `.env.example` is intentionally placeholder-only and `.gitignore` excludes local secrets and generated artifacts.
