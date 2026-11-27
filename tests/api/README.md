# API Test Framework

Playwright Test framework for exercising HTTP API calls against a configurable
server, with configurable authentication.

## Structure
```
tests/api/
  helpers/
    config.ts     # loads base URL, token, timeout from env
    auth.ts       # bearer / api-key / basic auth header builders
    api-client.ts # Playwright APIRequestContext wrapper
  fixtures/
    api-fixtures.ts  # `api` fixture for tests
  specs/
    example.spec.ts  # example API tests
  helpers/
    config.spec.ts   # unit tests for config (no network)
    auth.spec.ts     # unit tests for auth helpers (no network)
spec.md            # acceptance criteria & decisions
.env.example       # copy to .env and set real values
```

## Configuration
All values come from environment variables so secrets never live in code:

| Variable | Purpose | Default |
| --- | --- | --- |
| `PLAYWRIGHT_BASE_URL` | Base URL of the API under test | `http://localhost:3000` |
| `API_AUTH_TOKEN` | Bearer token added to every authenticated request | (none) |
| `API_REQUEST_TIMEOUT_MS` | Per-request timeout | `30000` |

Copy `.env.example` to `.env` locally and set real values in CI secrets.

## Commands
```
npm install            # install dependencies
npx playwright install # install browsers (once)
npm test               # run all API tests
npm run test:headed    # run with a visible browser
```

## Writing a test
Use the `api` fixture, which is an `ApiClient` bound to Playwright's
`request` APIRequestContext:

```ts
import { test, expect } from '../fixtures/api-fixtures';

test('GET items', async ({ api }) => {
  const res = await api.get('/items');
  api.expectOk(res);
  const body = await api.json(res);
  expect(body).toBeDefined();
});
```

- `api.get/post/put/patch/delete(path, options)` — `options.headers` adds
  per-request headers; `options.auth: false` skips the bearer token.
- `api.expectOk(res)` / `api.expectError(res)` — status assertions.
- `api.json(res)` — parse JSON body safely.

Authentication is a bearer token read from `API_AUTH_TOKEN` and applied
automatically to every request. Add other schemes in `helpers/auth.ts`.

## Acceptance criteria
See `spec.md` for the numbered Given/When/Then acceptance criteria and the
decision sheet.
