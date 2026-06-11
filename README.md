# BloodLink

BloodLink is a production-oriented healthcare SaaS web application for real-time blood donation and emergency blood request coordination. It connects donors, patients, hospitals, blood banks, and administrators through role-specific dashboards, blood group matching surfaces, request workflows, rewards, verification states, and real-time notification architecture.

## Technology

- React 19 with TanStack Start and file-based routing
- Tailwind CSS 4 for the responsive healthcare UI
- Chart.js and react-chartjs-2 for hospital/admin analytics
- Lucide React icons for accessible medical and dashboard controls
- Netlify Functions for the API surface
- Netlify Database with Drizzle ORM for persistent application records
- JWT-ready authentication endpoints using bcrypt password hashing
- Express-compatible server module for backend architecture extension

## Local Development

Install dependencies and run the Netlify/TanStack development server:

```bash
npm install
npm run dev
```

The Netlify deployment build uses `vite build` and publishes `dist/client`.

## Key Routes

- `/` public BloodLink website
- `/auth/signup` and `/auth/login`
- `/admin/login`
- `/donor/dashboard`, `/donor/profile`, `/donor/history`, `/donor/emergency-requests`, `/donor/achievements`, `/donor/wallet`, `/donor/notifications`, `/donor/settings`
- `/patient/dashboard`, `/patient/request`, `/patient/matches`, `/patient/history`, `/patient/notifications`
- `/hospital/dashboard`, `/hospital/requests`, `/hospital/patients`, `/hospital/analytics`, `/hospital/verification`
- `/admin/dashboard`, `/admin/donors`, `/admin/patients`, `/admin/hospitals`, `/admin/approvals`, `/admin/emergencies`, `/admin/analytics`, `/admin/notifications`, `/admin/reports`
- `/profile/settings`, `/legal/privacy`, `/legal/terms`

## Database

The schema is defined in `db/schema.ts`. Netlify Database migrations are generated into `netlify/database/migrations` and are applied by Netlify during deploy.

## API

The Netlify Function in `netlify/functions/api.ts` exposes:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/requests`
- `POST /api/requests`

Set `JWT_SECRET` in the Netlify environment before using login responses in production.
