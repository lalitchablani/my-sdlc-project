# Manual Testing Guide — Playwright API Test Framework

This guide walks through running the API test framework manually: configuring the server URL and authentication, running offline unit tests, and running live tests against a real server.

## 1. Install dependencies

```powershell
npm install
```

Install Playwright browsers (one-time):

```powershell
npx playwright install
```

## 2. Configure the server URL and authentication

All configuration comes from environment variables. **Nothing is hardcoded.**

### Step A: Create `.env`

Copy the example file:

```powershell
copy .env.example .env
```

Open `.env` and fill in the real values:

```ini
# Base URL of the API under test (configurable per environment)
PLAYWRIGHT_BASE_URL=https://api.your-server.com

# Bearer token for authenticated requests (leave empty for unauthenticated tests)
API_AUTH_TOKEN=your-bearer-token-here

# Request timeout in milliseconds
API_REQUEST_TIMEOUT_MS=30000

# Max retry attempts for 429/500/502/503 responses
API_REQUEST_MAX_RETRIES=2

# Delay in milliseconds between retry attempts
API_REQUEST_RETRY_DELAY_MS=1000
```

### Where to update each setting

| Setting | Where to edit | Purpose |
|---|---|---|
| API URL | `.env` → `PLAYWRIGHT_BASE_URL` | Target server for all API requests |
| Bearer token | `.env` → `API_AUTH_TOKEN` | Sent as `Authorization: Bearer <token>` on every authenticated request |
| API key / Basic auth | Per-request in test code | See section 5 below |
| Timeout | `.env` → `API_REQUEST_TIMEOUT_MS` | Per-request timeout before failing |
| Retry count / delay | `.env` → `API_REQUEST_MAX_RETRIES`, `API_REQUEST_RETRY_DELAY_MS` | Retry behavior for 429/500/502/503 |

### Important: never commit secrets

`.env` is listed in `.gitignore` and must never be committed. Only `.env.example` (with placeholder/empty values) is tracked in Git.

## 3. Run the tests

### Offline unit tests (no server required)

These verify config loading, auth header building, and secret redaction. They do **not** make network calls:

```powershell
npx playwright test tests/api/helpers/
```

Expected result: all pass, zero network dependency.

### Full test suite (live-server tests skipped)

```powershell
npm test
```

This runs all tests. The live-server example tests under `tests/api/specs/example.spec.ts` are automatically **skipped** unless `API_TEST_LIVE=1` is set, so this command stays green without a running server.

### Live-server tests (requires a running server)

Point the framework at your server and run the example tests against it:

```powershell
$env:PLAYWRIGHT_BASE_URL="https://api.your-server.com"
$env:API_AUTH_TOKEN="your-bearer-token"
$env:API_TEST_LIVE="1"
npx playwright test tests/api/specs/example.spec.ts
```

Or, using `.env`:

```powershell
# Edit .env first, then:
$env:API_TEST_LIVE="1"
npx playwright test
```

## 4. Write a manual test

Create a new file under `tests/api/specs/`, for example `tests/api/specs/manual.spec.ts`:

```ts
import { test, expect } from '../fixtures/api-fixtures';

test('manual GET health check', async ({ api }) => {
  const res = await api.get('/health');
  api.expectOk(res); // asserts status 200
});

test('manual POST creates an item', async ({ api }) => {
  const res = await api.post('/items', { name: 'manual-test' });
  expect(res.status()).toBeGreaterThanOrEqual(200);
  expect(res.status()).toBeLessThan(300);
});
```

Run it:

```powershell
npx playwright test tests/api/specs/manual.spec.ts
```

## 5. Authentication schemes

### Bearer token (default, configured in `.env`)

Set `API_AUTH_TOKEN` in `.env`. Every request made through the `api` fixture automatically includes:

```
Authorization: Bearer <your-token>
```

To skip auth for a single request (e.g. a public endpoint):

```ts
const res = await api.get('/public', { auth: false });
```

### API key

The client supports API keys via per-request headers. No `.env` change needed:

```ts
const res = await api.get('/items', {
  headers: { 'X-API-Key': 'your-api-key' },
});
```

### Basic auth

```ts
import { basicAuth } from '../helpers/auth';

test('basic auth request', async ({ api }) => {
  const res = await api.request.fetch(api['url']('/items'), {
    method: 'GET',
    headers: basicAuth('username', 'password'),
  });
  expect(res.status()).toBeGreaterThanOrEqual(200);
});
```

*(The `url` method is private; for Basic auth on a specific path, construct the full URL or add a helper method to `ApiClient`.)*

## 6. Verify what the client does

The `ApiClient` exposes convenience assertions:

```ts
api.expectOk(res);        // asserts status === 200
api.expectError(res);     // asserts status >= 400
const body = await api.json(res); // safely parses JSON, returns undefined for non-JSON
```

## 7. Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| `ECONNREFUSED` / `ENOTFOUND` | `PLAYWRIGHT_BASE_URL` points to a server that isn't running | Check `.env` `PLAYWRIGHT_BASE_URL`; start the server; confirm the URL is reachable from this machine |
| `401 Unauthorized` | `API_AUTH_TOKEN` is missing, expired, or wrong | Check `.env` `API_AUTH_TOKEN`; regenerate the token; confirm the endpoint accepts bearer auth |
| Tests skip instead of running | `API_TEST_LIVE` is not set to `1` | Run with `$env:API_TEST_LIVE="1"` before `npx playwright test` |
| Secrets appearing in logs | URL contains `?token=`, `?api_key=`, etc. | The client redacts known secret query keys; add more keys to `REDACTED_QUERY_KEYS` in `tests/api/helpers/logger.ts` if needed |
| `tsc` type errors | TypeScript config mismatch | Run `npx tsc --noEmit` to check; ensure `tsconfig.json` includes `tests/**/*.ts` |

## 8. Files reference

| File | Purpose |
|---|---|
| `.env.example` | Template — copy to `.env` and fill in real values |
| `.env` | Local secrets (never committed) |
| `playwright.config.ts` | Playwright config; reads `PLAYWRIGHT_BASE_URL` and `API_AUTH_TOKEN` |
| `tests/api/helpers/config.ts` | Loads all env vars into `AppConfig` |
| `tests/api/helpers/auth.ts` | Bearer / API-key / Basic auth header builders |
| `tests/api/helpers/api-client.ts` | `ApiClient` wrapper with retry, logging, correlation IDs |
| `tests/api/helpers/logger.ts` | Structured JSON logger with secret redaction |
| `tests/api/fixtures/api-fixtures.ts` | `api` fixture for tests |
| `tests/api/specs/example.spec.ts` | Example live-server tests |
| `tests/api/helpers/config.spec.ts`, `logger.spec.ts` | Offline unit tests |
| `tests/api/spec.md` | Acceptance criteria and failure-mode contract |
| `tests/api/review/findings.md` | Five-axis review findings |
