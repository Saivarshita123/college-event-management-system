# CampusFlow QA report

Date: 2026-12-06

## Dependency recovery

- Package manager: npm.
- Node.js: `v24.22.1`.
- npm: `10.9.2`.
- Registry: `https://registry.npmjs.org/`.
- Lockfile: `package-lock.json`, npm lockfile v3, regenerated and tracked.
- Root cause of the earlier stall: the first install had a damaged/incomplete lockfile and npm spent a long time reifying the dependency tree. npm reported `invalid or damaged lockfile detected`. A clean `npm ci` completed after the lockfile was regenerated.
- Recovery: added the missing declared `autoprefixer` dependency required by `postcss.config.mjs`, regenerated the lockfile with `npm install`, and verified reproducibility with `npm ci`.
- Clean install result: PASS — `added 772 packages in 49m`.
- No `--force` or `--legacy-peer-deps` was used. No credentials or `node_modules` are tracked.
- Install warnings: upstream deprecation notices for Clerk/Lucia/Oslo packages and ESLint 9; they did not fail installation.

## Verification results

| Check | Result | Evidence |
| --- | --- | --- |
| TypeScript | PASS | `npm run typecheck` exits 0 |
| ESLint | PASS | `npm run lint` exits 0 using checked-in `eslint.config.mjs` |
| Convex local setup | PASS | `npx convex dev --once` prepared the local deployment, applied indexes, and reported `Convex functions ready` |
| Convex standalone codegen retry | BLOCKED | Later `npx convex codegen` hit `Access is denied` while bundling `convex/server`; generated `_generated` files already exist locally |
| Production build | PASS with non-fatal environment warning | `npm run build` compiled, type-checked, generated 9/9 static pages, and exited 0 |
| Build warning | OPEN | Next attempted to patch optional SWC lock entries but registry access failed with `fetch failed` / `EACCES`; this did not prevent the build |
| Route generation | PASS | `/`, `/admin`, admin event/participant/announcement routes, `/events/[id]`, and `/sign-in/[[...sign-in]]` generated |

## Feature review

Completed with real Convex calls:

- Public homepage and published-event discovery.
- Event detail route and registration form.
- Duplicate registration and capacity validation in `convex/registrations.ts`.
- Clerk-compatible protected `/admin` middleware.
- Convex server-side admin checks through `requireAdmin`.
- Event creation, event listing, archive operation, and status-aware publishing model.
- Participant listing and attendance status updates.
- Published announcements and admin announcement creation.
- Live dashboard totals and upcoming-event analytics.
- Responsive public and admin layouts.

Remaining gaps:

- Event edit UI is not yet exposed as a separate admin route; the Convex `updateEvent` mutation exists.
- Registration deadline validation is not modeled yet; the schema has event dates but no deadline field.
- CSV/PDF report export is not implemented; dashboard analytics are live but currently presented as totals/lists.
- Student self-service cancellation and confirmation email delivery are not implemented.
- A production Convex deployment and real Clerk issuer/admin seed have not been configured.

## External configuration required

- `NEXT_PUBLIC_CONVEX_URL` and a production Convex deployment.
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, and the production `CLERK_JWT_ISSUER_DOMAIN`.
- At least one Convex `admins` row matching an authenticated Clerk email.
- Vercel project environment variables and repository authentication for deployment.

## Git

- Branch: `feature/campusflow-event-management`.
- Previous implementation commit: `ded9106`.
- Dependency recovery and QA changes are ready to commit after this report update.
