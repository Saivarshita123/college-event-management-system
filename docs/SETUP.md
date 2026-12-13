# CampusFlow setup

## Local development

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npx convex dev` and set `NEXT_PUBLIC_CONVEX_URL` to the generated deployment URL.
5. Run `npm run dev`.

The public site is available at `http://localhost:3000`; the organizer workspace is at `/admin`.

## Authentication

Clerk is the identity provider and Convex verifies Clerk JWTs through `convex/auth.config.ts`. Create a Clerk JWT template named `convex`, set its issuer domain in `CLERK_JWT_ISSUER_DOMAIN`, and include the Clerk `sub`, `email`, `email_verified`, and name claims. Every administrative Convex query and mutation calls `requireAdmin`; the browser UI is not an authorization boundary.

## First Super Admin provisioning

The `admins` table is intentionally fail-closed. An empty table never grants access. To provision the first Super Admin in the active development deployment (`enchanted-giraffe-753`), configure **one** server-side Convex variable, preferably the immutable Clerk subject:

```powershell
npx convex env set CAMPUSFLOW_FIRST_SUPER_ADMIN_CLERK_USER_ID user_... --deployment enchanted-giraffe-753
```

Alternatively, configure the exact email from the signed-in Clerk identity (the `convex` JWT must contain the email claim):

```powershell
npx convex env set CAMPUSFLOW_FIRST_SUPER_ADMIN_EMAIL admin@college.edu --deployment enchanted-giraffe-753
```

These are Convex environment variables, configured with the Convex CLI or Convex dashboard for that deployment; do not put them in `.env.local`, Vercel, or client-side code. Do not share Clerk secret keys. In the Clerk Dashboard, edit the `convex` JWT template so its claims include `sub`, `email`, `email_verified`, and `name` (or `given_name`/`family_name`). Sign in as the configured Clerk account, open `/admin`, and click **Provision Super Admin**. The server checks the identity from `ctx.auth.getUserIdentity()`, requires a verified non-empty email and name, writes the exact `subject`, and is idempotent for the same record. If the sole existing admin row is malformed, the same authorized action repairs it; valid or unrelated rows close bootstrap. Subsequent accounts must be added by an existing administrator through a separately authorized server-side flow.
