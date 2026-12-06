# CampusFlow

CampusFlow is a college event, workshop and hackathon management system built with Next.js, React, TypeScript, Tailwind CSS and Convex.

The repository includes a futuristic public discovery experience, a SaaS-style organizer dashboard, Convex event and registration models, deployment documentation, and QA guidance.

See [docs/SETUP.md](docs/SETUP.md) for local setup and [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for Vercel and Convex deployment.

Administrative access is server-authorized by Convex against the `admins` table. Configure Clerk and seed at least one admin record before using `/admin` in a deployed environment.
