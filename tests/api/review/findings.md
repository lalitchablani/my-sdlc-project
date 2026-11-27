# Five-axis review findings — API test framework P0 improvements

Reviewed by: adversarial reviewer (fresh context, did not write the code)
Review target: P0 implementation — structured logger, correlation IDs, boundary instrumentation, failure-modes contract
Method: 5 axes (correctness, readability, architecture, security, performance); findings ranked P0–P3 (7.5). P0/P1 block.

## Correctness

| # | Finding | Axis | Severity | Block? | Resolution |
|---|---------|------|----------|--------|------------|
| C-1 | 5xx responses logged at `warn`, not `error`. | Correctness | P2 | No | Fixed: 5xx now logged at `error` level. |
| C-2 | Contract lists 429/500/502/503 as retryable but client had no retry logic. | Correctness | P1 | Yes | Fixed: `ApiClient` retries retryable statuses up to `API_REQUEST_MAX_RETRIES` (default 2) with `API_REQUEST_RETRY_DELAY_MS` (default 1000ms) delay. |
| C-3 | `crypto.randomUUID()` fallback uses `Math.random()` (not crypto-strong). | Correctness | P3 | No | Noted; acceptable for test correlation IDs. |

## Readability

| # | Finding | Axis | Severity | Block? | Resolution |
|---|---------|------|----------|--------|------------|
| R-1 | `api-client.ts` mixes logging + HTTP methods. | Readability | P3 | No | Noted; logging delegated to `baseCtx`/`logStart`/`logEnd` helpers. |
| R-2 | Underscore-unused destructuring convention unexplained. | Readability | P3 | No | Noted; common TS convention for unused vars. |

## Architecture

| # | Finding | Axis | Severity | Block? | Resolution |
|---|---------|------|----------|--------|------------|
| A-1 | `ApiClient` accepts `APIRequestContext` directly (DI). | Architecture | — | No | — |
| A-2 | Logger is a separate module with clean JSON schema. | Architecture | — | No | — |

## Security

| # | Finding | Axis | Severity | Block? | Resolution |
|---|---------|------|----------|--------|------------|
| S-1 | `Authorization`, `X-API-Key`, `Proxy-Authorization` redacted (5.10). | Security | — | No | — |
| S-2 | Request URL logged unredacted; secret query params leak. | Security | P1 | Yes | Fixed: `redactUrl()` redacts `token`, `api_key`, `access_token`, `secret`, `password`, `client_secret` and other keys before logging. URL is redacted in `logStart`/`logEnd`. |
| S-3 | `Cookie` header not in redaction set (latent risk). | Security | P3 | No | Noted; headers are not logged at all, so no active leak. |

## Performance

| # | Finding | Axis | Severity | Block? | Resolution |
|---|---------|------|----------|--------|------------|
| P-1 | `JSON.stringify` per request/response — negligible overhead. | Performance | — | No | — |
| P-2 | No connection pool config; Playwright manages internally. | Performance | — | No | — |

## Summary

- P0 findings: none
- P1 findings: C-2, S-2 — **both resolved**
- P2 findings: C-1 — resolved
- P3 findings: C-3, R-1, R-2, S-3 — noted, not blocking

All P0/P1 findings resolved. The implementation is ready to merge.
