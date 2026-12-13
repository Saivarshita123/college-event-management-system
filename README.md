# CampusFlow

**Discover. Participate. Innovate.**

CampusFlow is a college event, workshop and hackathon management platform. Students can discover published events, review event details, register and securely look up registration status. Organizers can manage the event lifecycle, participants, categories, announcements, settings and reports.

## Product Features

- Convex-backed event discovery with search, category/type filters, sorting and pagination.
- Event details, optional HTTPS event artwork, capacity and registration-deadline feedback.
- Student registration with server-side validation and private lookup tokens.
- Organizer tools for event publishing, participant status and attendance, category activation, announcements and settings.
- Live dashboard metrics, event-type visualization, filtered reports and CSV exports.
- Responsive public pages and admin navigation with loading, empty and error states.

The interface uses real Convex data. Empty database states remain empty; the UI never inserts sample records.

## Technology

Next.js App Router, React, TypeScript, Tailwind CSS, Convex and Clerk.

See [docs/SETUP.md](docs/SETUP.md) for local setup and [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for Vercel and Convex deployment. The admin portal is at `/admin`; Convex verifies each admin operation against the `admins` table.

Administrative access is server-authorized by Convex against the `admins` table. Configure Clerk and use the closed-by-default first Super Admin workflow in [docs/SETUP.md](docs/SETUP.md) before using `/admin` in a deployed environment.

## Development Preview Data

Run `npm run seed:dev` to add eight standard categories, 24 fictional future events and one clearly labeled development announcement to the configured dev deployment. The command is pinned to `dev:enchanted-giraffe-753`, refuses any other or missing deployment, and is safe to repeat: it skips matching slugs instead of duplicating or deleting records. It never targets production. Seeded events use unique external HTTPS image URLs and are marked as development demo content in their descriptions and cards.

The seed command does not create participants. Registration tests performed during QA use clearly marked `DEV-CHECK` student IDs and `.example.invalid` email addresses in the dev deployment only.

## Current readiness

The current audit and verification results are in [docs/QA_REPORT.md](docs/QA_REPORT.md). Run `npm test`, `npm run typecheck`, `npm run lint`, `npx convex dev --once` and `npm run build` for local verification. Authenticated end-to-end workflows require a configured Clerk session and an authorized admin row.

For production setup, follow [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md).
