# API Test Framework Spec

## Goal
A Playwright Test framework for exercising HTTP API calls against a configurable server, with configurable authentication, so the team can add and run API tests without hardcoding URLs or credentials.

## Users
- Developers adding API tests
- CI running API tests against deploy targets

## Non-goals
- UI / browser testing
- Load or performance testing
- Mock server (tests call a real server)

## Constraints
- Server URL must be configurable (never hardcoded in tests).
- Authentication must be configurable (token source and scheme).
- No secrets committed to the repo (use .env + .env.example).
- Tests run with `npx playwright test`.

## Acceptance criteria (numbered, Given/When/Then)
1. Given a `PLAYWRIGHT_BASE_URL` env var is set, when a test makes an API request, then the request targets that base URL.
2. Given no `PLAYWRIGHT_BASE_URL` is set, when tests run, then they fall back to `http://localhost:3000`.
3. Given a valid bearer token is provided via `API_AUTH_TOKEN`, when a test uses the authenticated client, then requests include `Authorization: Bearer <token>`.
4. Given an invalid/missing token, when a test calls a protected endpoint, then the request is sent without a bearer header (auth is opt-in, tests assert the status).
5. Given a test needs a custom header, when it uses the API client, then it can merge extra headers per-request.
6. Given CI runs the framework, when `npm test` is invoked, then tests execute and exit with a non-zero code on failure.

## Failure modes in the contract (2.15)
For every request the client makes, the documented failure behaviour is:

| Failure mode | Signal | Retryable? | Expected test action |
| --- | --- | --- | --- |
| Connection refused / DNS failure | `ECONNREFUSED` / `ENOTFOUND` thrown | No | Assert the error is thrown; do not treat as a 2xx. |
| Timeout | Request exceeds `API_REQUEST_TIMEOUT_MS` | No | Assert the error is thrown; surface in CI logs. |
| 401 Unauthorized | HTTP 401 | No | Assert status; check `API_AUTH_TOKEN` is set and valid. |
| 403 Forbidden | HTTP 403 | No | Assert status; token lacks permission. |
| 429 Too Many Requests | HTTP 429 | Yes (with backoff) | Retry after `Retry-After` or fixed backoff. |
| 500 Internal Server Error | HTTP 500 | Yes | Retry once, then assert. |
| 502/503 Bad Gateway / Unavailable | HTTP 502/503 | Yes | Retry once, then assert. |
| Non-JSON body | `content-type` lacks `application/json` | No | `api.json()` returns `undefined`; assert on status/text instead. |

The client logs every request and failure as a structured event with correlation ID,
method, URL, status, duration and error message. Authorization headers are redacted
(5.10) so tokens never appear in logs.

## Decisions (decision sheet)
| Decision | Choice | Who | Why | Register id |
| --- | --- | --- | --- | --- |
| Language/runtime | TypeScript + Playwright Test | Coordinator (assumption) | Playwright's primary, best-supported API-testing surface | ASSUMPTION-1 |
| Auth scheme (default) | Bearer token | Coordinator (recommended) | Most common for HTTP APIs; client is extensible | QUESTION-1 |
| Config source | Env vars + Playwright config + .env.example | Coordinator (assumption) | Keeps secrets out of code; works locally and in CI | ASSUMPTION-2 |
| Test location | tests/api/ | Coordinator (assumption) | Clear separation from any future UI tests | ASSUMPTION-3 |

## Open questions
- QUESTION-1: Confirm Bearer token is the right default auth scheme (or API key / Basic auth).

## Revisit triggers
- If the team uses API key or Basic auth, add an auth scheme option to the client (triggered by first test that needs it).