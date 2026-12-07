# 01 Foundation & DevOps — Tasks
- [x] Create `backend/`, `frontend/`, `docker-compose.yml`, `.env.example`, `README.md`
- [x] Backend: FastAPI app factory, `/api/v1/health`, CORS from env
- [x] Frontend: Vite + React 19 + TS + React Router + Tailwind v4 stub; Vite `/api` proxy
- [x] `backend/Dockerfile` and `frontend/Dockerfile` (dev and nginx preview targets)
- [x] Compose: `api` 8000, `web` 5173 / 8080, SQLite volume
- [x] Config via `.env`: `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CORS_ORIGINS`
- [x] Tooling: ruff, mypy (light), ESLint/oxlint, Prettier, pytest, Vitest, Playwright installed
- [x] `scripts/banned-strings.sh` (Go Logistics name, phone, address) + `make check`
- [x] README: Docker run and local run steps
- [x] Mark `app/` as LEGACY in README

**Status: DONE (2026-12-07)** — `make check` exits 0; API `/docs` 200; Vite proxy `/api/v1/health` returns ok.
Notes: Dockerfiles + compose are written and `docker compose config` validates, but images were not built/run here. Playwright is installed with a smoke spec; browsers not downloaded yet (`npx playwright install`) so `npm run e2e` is unrun.
