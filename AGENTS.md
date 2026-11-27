# AGENTS.md

The short, always-on rules file for this project. Keep it short. Principle 8.2.

Profile: solo. The process for this profile is in [PROCESS.md](PROCESS.md).

## Stack

TypeScript + Playwright Test (API tests under tests/api/).

## Commands

- `npm install` — install dependencies
- `npx playwright test` — run API tests
- `API_TEST_LIVE=1 npx playwright test` — also run live-server example tests

## Conventions

- Server URL and auth token come from env vars (see .env.example); never hardcode URLs or commit secrets.
- Tests live under tests/api/ with helpers/ (config, auth, api-client), fixtures/ (api fixture), specs/ (tests).
- Always run the tests before you commit.

## Boundaries

- Always: run the tests before you commit.
- Ask first: TODO
- Never: commit secrets, force-push shared branches, disable a quality check without saying why.
