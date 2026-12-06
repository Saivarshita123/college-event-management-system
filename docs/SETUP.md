# CampusFlow setup

## Local development

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npx convex dev` and set `NEXT_PUBLIC_CONVEX_URL` to the generated deployment URL.
5. Run `npm run dev`.

The public site is available at `http://localhost:3000`; the organizer workspace is at `/admin`.

## Authentication

Clerk is the identity provider and Convex verifies Clerk JWTs through `convex/auth.config.ts`. Create a Clerk JWT template named `convex`, set its issuer domain in `CLERK_JWT_ISSUER_DOMAIN`, and create an `admins` row for each organizer email. Every administrative Convex query and mutation calls `requireAdmin`; the browser UI is not an authorization boundary.
