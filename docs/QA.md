# QA report

## Baseline checks

- TypeScript strict mode is enabled.
- Public event listing has a Convex query with a graceful development fallback.
- Registration mutation validates event status, capacity, and duplicate email.
- Admin dashboard is separated under `/admin` and is ready for server-side auth middleware.

## Required pre-production checks

- Add and test Clerk middleware and Convex identity checks.
- Run `npm run typecheck` and `npm run build` after installing dependencies.
- Test registration, cancellation, capacity limits, announcements, exports, and mobile layouts against a production Convex deployment.

## Environment validation status

The source tree and Git branch setup were attempted in the coding environment. Dependency installation and automated checks could not complete because `npm install` did not finish and the sandbox identity cannot write the existing `.git` metadata. No production credentials were available, so Convex deployment and Clerk sign-in verification remain operator-run steps.
