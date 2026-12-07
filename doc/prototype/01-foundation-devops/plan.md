# 01 Foundation & DevOps — Plan
**Phase 0 · Depends on:** nothing · **Unlocks:** every other module

## Goal
A repo skeleton that runs end to end: hello page, API `/docs`, one command to start, one command to check quality.

## Scope
- In: repo layout, Docker Compose, env config, lint/test tooling, `make check` with the banned-string grep.
- Out: any real feature code.

## Approach
1. Create the folder layout from the master plan (`backend/`, `frontend/`, compose, env, README). The legacy `app/` stays read-only until parity.
2. Stub both apps so Compose has something to run.
3. Wire quality tooling once, so every later module inherits it.

## Risks
- Tooling drift between Docker and local run → same env var names and ports in both paths.
- Banned-string grep too noisy → keep the list in one file.

## Exit criteria
`docker compose up` shows a hello page and `/docs`; `make check` passes on the stubs.
