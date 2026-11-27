/**
 * Configuration for the API test framework.
 *
 * All values come from environment variables so the server URL and
 * credentials are never hardcoded. Copy .env.example to .env locally and
 * set the real values in CI secrets.
 */

export interface AppConfig {
  baseURL: string;
  apiToken: string | undefined;
  requestTimeoutMs: number;
  maxRetries: number;
  retryDelayMs: number;
}

export function loadConfig(): AppConfig {
  return {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000',
    apiToken: process.env.API_AUTH_TOKEN,
    requestTimeoutMs:
      parseInt(process.env.API_REQUEST_TIMEOUT_MS ?? '30000', 10) || 30000,
    maxRetries: parseInt(process.env.API_REQUEST_MAX_RETRIES ?? '2', 10) || 2,
    retryDelayMs:
      parseInt(process.env.API_REQUEST_RETRY_DELAY_MS ?? '1000', 10) || 1000,
  };
}
