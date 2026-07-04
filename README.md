# bbl_tech_dev_fest_2026

A simple full-stack starter with a **NestJS** backend and a **React (Vite + TypeScript)** frontend.

## Structure

```
.
├── backend/    # NestJS API (port 3000)
└── frontend/   # React + Vite app (port 5173)
```

## Getting started

### Backend

```bash
cd backend
npm install
npm run start:dev    # watch mode on http://localhost:3000
```

Endpoints:
- `GET /` — plain greeting
- `GET /api/message` — `{ "message": "..." }` (consumed by the frontend)

### Frontend

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

The frontend fetches from the backend at `http://localhost:3000` by default.
Override it with a `VITE_API_URL` environment variable (e.g. in `frontend/.env`).

Run both at the same time (in separate terminals) to see the backend message
rendered in the browser.
