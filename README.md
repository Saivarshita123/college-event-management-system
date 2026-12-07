# CampusFlow

CampusFlow is a college event, workshop and hackathon management system built with Next.js, React, TypeScript, Tailwind CSS and Convex.

The repository includes a futuristic public discovery experience, searchable and filterable Convex-backed event discovery, secure registration lookup, a SaaS-style organizer dashboard, event lifecycle management, participant approvals and attendance, categories, announcements, analytics, activity logs, settings, and CSV reporting.

See [docs/SETUP.md](docs/SETUP.md) for local setup and [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for Vercel and Convex deployment.

Administrative access is server-authorized by Convex against the `admins` table. Configure Clerk and seed at least one admin record before using `/admin` in a deployed environment.

## Current readiness

The current audit and verification results are in [docs/QA_REPORT.md](docs/QA_REPORT.md). TypeScript, ESLint, Convex local preparation, responsive browser smoke tests, and the production build pass locally. Production Clerk/Convex credentials are still required for authenticated end-to-end workflows.

For production setup, follow [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md).
