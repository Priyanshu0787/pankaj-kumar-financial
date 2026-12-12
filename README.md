# Pankaj Kumar Financial Services

Web application and protected admin workspace for **Pankaj Kumar Financial Services** (Bokaro Steel City, Jharkhand, India).

## Structure
- `apps/web` — Public website & protected admin UI (React, Vite, TypeScript, Tailwind CSS)
- `apps/api` — REST API & workflow/notification services (Node.js, Express, TypeScript)
- `packages/shared` — Shared TypeScript types and validation schemas
- `infrastructure/docker` — Container definitions and compose setup
- `scripts` — Database seed and maintenance scripts
- `docs` — SRS, API notes, security checklist, and runbooks
- `.github/workflows` — CI and deployment workflows

## Development Workflow
Built incrementally phase by phase and module by module. Copy `.env.example` to `.env` for local configuration and never commit real secrets.
