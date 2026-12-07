# 01 Foundation & DevOps — Spec

## Layout
```
onpace/
├── backend/{app/{main.py,core,models,schemas,routers,seed},tests,pyproject.toml,Dockerfile}
├── frontend/{src/{pages,components,features,api,hooks,styles,lib},public,Dockerfile}
├── docker-compose.yml  ├── .env.example  ├── Makefile  └── README.md
```

## Runtime
| Service | Port | Notes |
|---|---|---|
| api | 8000 | uvicorn; `/docs` |
| web | 5173 (dev) / 8080 (nginx build) | proxies `/api` to api |

Local: `uvicorn app.main:app --reload` and `npm run dev`.

## Environment
| Var | Purpose |
|---|---|
| DATABASE_URL | SQLite path, swappable to Postgres |
| JWT_SECRET | token signing |
| ADMIN_EMAIL / ADMIN_PASSWORD | seeded demo admin |
| CORS_ORIGINS | allowed web origins |

## `make check`
ruff → mypy → pytest → ESLint → Vitest → banned-string grep. Fails on any hit of the banned list.

## Acceptance
Hello page renders, `/docs` loads, `make check` exits 0.
