# Financial Dashboard

Personal finance management app scaffold covering authentication, 50/30/20 budgeting, expenses, goals, reports, and data import/export. The repo includes an Express + Postgres API and a lightweight vanilla JS frontend.

## Stack
- Backend: Node.js (Express), PostgreSQL, JWT auth, bcrypt, pg
- Frontend: Static HTML/CSS/JS (served via `serve`), responsive layout
- DevOps: Docker + Docker Compose

## Project Structure
```
backend/        # Express API (routes, controllers, models, seed categories)
frontend/       # Static frontend (public assets + src)
docker-compose.yml
```

## Quick Start (Docker)
1) Copy env: `cp backend/config/env.example backend/.env`  
2) Launch all services (schema is auto-applied via `docker-entrypoint-initdb.d`):
```bash
docker-compose up --build
```
- API: http://localhost:3000  
- Frontend: http://localhost:5173

> The API seeds default 50/30/20 categories on first use when the `categories` table is empty.

## Local Development (without Docker)
- Backend:
```bash
cd backend
cp config/env.example .env
npm install
psql "$DATABASE_URL" -f db/schema.sql  # ensure Postgres is running
npm run dev
```
- Frontend:
```bash
cd frontend
npm install
npm run dev
```

## API Surface (key paths)
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/verify`
- Categories: `GET /api/categories`, `GET /api/categories/:type`, `POST /api/categories`
- Expenses: `POST /api/expenses`, `GET /api/expenses`, stats under `/api/expenses/stats/*`
- Goals: `POST /api/goals`, `GET /api/goals`, `POST /api/goals/:id/add-amount`
- Reports: `/api/reports/monthly`, `/api/reports/budget-compliance`, `/api/reports/trends`
- Import/Export: `GET /api/data/export`, `GET /api/data/export-csv`, `POST /api/data/import`

## Frontend Notes
- Source modules live in `frontend/src/js`; `npm run build` copies them to `public/js`.
- The sample UI ships with demo data for expenses/goals; wire the `api.js` helpers to the backend to fetch live data.
- Colors match the spec: needs (#2180c6), wants (#e6815f), savings (#32b8c6), primary teal (#218289).

## Next Steps
- Add automated migrations/seeding instead of manual `schema.sql`.
- Implement full validation and error responses per endpoint contract.
- Connect frontend forms to live API endpoints and add charts (e.g., Chart.js). 
