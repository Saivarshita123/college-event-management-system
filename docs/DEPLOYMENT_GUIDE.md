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
5. Seed the Convex `admins` table with the exact email address of each organizer. Do not use a client-side flag or hardcoded credential.
6. Verify Clerk callbacks, `/sign-in`, `/admin` protection, event creation, publication, registration, capacity limits, and participant access in the production deployment.

## Secrets and repository safety

Never commit `.env.local`, Clerk secret keys, Convex deployment credentials, or generated local deployment state. `.env.example` is intentionally placeholder-only and `.gitignore` excludes local secrets and generated artifacts.
