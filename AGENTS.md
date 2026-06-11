# BloodLink Agent Guide

BloodLink is a TanStack Start React application for a healthcare blood donation and emergency request platform. It is intentionally multi-page, with public pages, separate authentication routes, donor/patient/hospital/admin dashboards, and a Netlify Database-backed API foundation.

## Architecture

- `src/routes/` contains file-based TanStack Router pages. Keep role modules separated under `donor`, `patient`, `hospital`, and `admin`.
- `src/components/BloodLinkLayout.tsx` contains shared layout primitives, navigation, cards, fields, and route shells.
- `src/lib/bloodlink-data.ts` contains realistic UI seed data used by the mock interface. Do not add fake donor names or fake hospital names.
- `src/styles.css` contains the full Tailwind/CSS visual system. The product uses a light healthcare SaaS style with BloodLink red, medical blue, green success states, soft cards, and alert animation.
- `db/schema.ts` defines persistent data tables with Drizzle ORM for Netlify Database.
- `netlify/database/migrations/` stores generated SQL migrations. Any schema change must include a new migration.
- `netlify/functions/api.ts` provides the serverless API surface for authentication and blood request CRUD.
- `server/express-app.ts` exists as an Express-compatible backend module for teams that want to extend the API outside serverless functions.

## Conventions

- Prefer existing layout primitives before adding new components.
- Keep routes role-specific and avoid collapsing modules into a single template page.
- Use Lucide icons for controls and navigation.
- Preserve accessibility basics: semantic headings, labeled fields, visible focusable controls, and readable contrast.
- Persistent app data must use Netlify Database through `@netlify/database` and Drizzle. Do not add local JSON persistence or in-memory state for records.
- Do not print environment variable values or secrets. `JWT_SECRET` is required for login token signing.

## Non-Obvious Decisions

The UI intentionally avoids personal mock donor names and unverified hospital names because the product requirements prohibit fake donors and fake hospitals. Placeholder copy uses verification-safe language instead.

The app uses Netlify Functions rather than a long-running Express server for deployment compatibility, while keeping an Express module to demonstrate the requested Node.js + Express backend architecture.
