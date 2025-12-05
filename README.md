# Personal Finance Dashboard (spec v1.2)

An Express-based API with a modular static front-end implementing the flows outlined in `financial-dashboard-spec-v.1.2.txt`.
The backend uses in-memory storage for quick demos and can be swapped for PostgreSQL or MongoDB.

## Structure
- `backend/`: Express app with routes for auth, expenses, goals, categories, reports, and 50/30/20 financial data.
  - `models/`: In-memory models for users, expenses, goals, categories, and shared data store.
- `frontend/`:
  - `public/`: Static assets served by Express.
  - `src/js/`: Modular ES modules (auth, expenses, reports, categories, financial data) copied into `public/src/js` via the `build` script.
- `docker-compose.yml`: Runs the API server (and can be extended with a database).

## Getting started
1. Install dependencies and start the API:
   ```bash
   cd backend
   npm install
   npm start
   ```
   The server exposes REST endpoints at `http://localhost:4000` and serves the static UI from `frontend/public`.

2. Sync frontend modules into the public folder (only needed if you edit `frontend/src/js`):
   ```bash
   cd frontend
   npm run build
   ```

3. Visit `http://localhost:4000` to open the dashboard. Register or log in, then add expenses, update financial data, and view summaries.

## Environment variables
Copy `backend/config/env.example` to `.env` and adjust as needed:
- `PORT` (default: `4000`)
- `JWT_SECRET` (required for auth)
- `CLIENT_ORIGIN` (allowed CORS origin)

## Docker Compose
Run the API in a container (replace image build as needed):
```bash
docker-compose up --build
```

## Notes
- Data persists only in memory; restart clears records.
- Default categories cover the Needs/Wants/Savings breakdown defined in the spec and support soft-deletion rules.
- Front-end uses ES modules split by feature to mirror the spec directory layout.
