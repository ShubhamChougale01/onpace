.PHONY: coverage pdfs check backend-check frontend-check banned dev up e2e prerender lighthouse qa

check: backend-check frontend-check banned

backend-check:
	cd backend && .venv/bin/python -m ruff check . && .venv/bin/python -m mypy app && .venv/bin/python -m pytest -q

frontend-check:
	cd frontend && npm run lint && npm test && npx tsc -b

banned:
	./scripts/banned-strings.sh

# Run API (:8000) and web (:5173) locally. Needs `make` in two shells or use `make up` for Docker.
dev:
	@echo "API:  cd backend && .venv/bin/alembic upgrade head && .venv/bin/python -m app.seed.seed && .venv/bin/uvicorn app.main:app --reload"
	@echo "Web:  cd frontend && npm run dev"

up:
	docker compose up --build

# Browser suites (axe, crawl, keyboard, responsive, flows). Needs the API running on :8000 with seed data.
e2e:
	cd frontend && npm run e2e

# Production build + prerendered HTML + sitemap.xml/robots.txt in frontend/dist (needs the API for CMS content).
prerender:
	cd frontend && npm run build && npm run prerender

# Lighthouse >= 90 gate (accessibility, SEO, best practices) on the production build.
lighthouse: prerender
	cd frontend && npm run lighthouse

# Everything: static checks, then the browser/QA gates.
qa: check e2e lighthouse

pdfs:
	python3 scripts/generate_placeholder_pdfs.py

# Regenerate doc/COVERAGE.md (source page -> route -> done); fails if a source page is missing.
coverage:
	node scripts/coverage.mjs
