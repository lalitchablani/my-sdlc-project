import { test, expect } from '../fixtures/api-fixtures';
import { loadConfig } from './config';
import { bearerAuth, apiKeyAuth, basicAuth, resolveAuth } from './auth';

test.use({});

test('config falls back to localhost when PLAYWRIGHT_BASE_URL is unset', () => {
  const orig = process.env.PLAYWRIGHT_BASE_URL;
  delete process.env.PLAYWRIGHT_BASE_URL;
  const cfg = loadConfig();
  expect(cfg.baseURL).toBe('http://localhost:3000');
  if (orig !== undefined) process.env.PLAYWRIGHT_BASE_URL = orig;
});

test('config uses PLAYWRIGHT_BASE_URL when set', () => {
  const orig = process.env.PLAYWRIGHT_BASE_URL;
  process.env.PLAYWRIGHT_BASE_URL = 'https://api.example.com';
  const cfg = loadConfig();
  expect(cfg.baseURL).toBe('https://api.example.com');
  if (orig !== undefined) process.env.PLAYWRIGHT_BASE_URL = orig;
  else delete process.env.PLAYWRIGHT_BASE_URL;
});

test('config reads API_AUTH_TOKEN when set', () => {
  const orig = process.env.API_AUTH_TOKEN;
  process.env.API_AUTH_TOKEN = 'test-token-123';
  const cfg = loadConfig();
  expect(cfg.apiToken).toBe('test-token-123');
  if (orig !== undefined) process.env.API_AUTH_TOKEN = orig;
  else delete process.env.API_AUTH_TOKEN;
});

test('bearerAuth produces an Authorization Bearer header', () => {
  expect(bearerAuth('abc-123')).toEqual({ Authorization: 'Bearer abc-123' });
});

test('apiKeyAuth produces a configurable header', () => {
  expect(apiKeyAuth('key-999')).toEqual({ 'X-API-Key': 'key-999' });
  expect(apiKeyAuth('key-999', 'Authorization')).toEqual({
    Authorization: 'key-999',
  });
});

test('basicAuth produces a Basic header', () => {
  const expected = `Basic ${Buffer.from('user:pass').toString('base64')}`;
  expect(basicAuth('user', 'pass')).toEqual({ Authorization: expected });
});

test('resolveAuth returns empty object when no token is provided', () => {
  expect(resolveAuth({ scheme: 'bearer' })).toEqual({});
  expect(resolveAuth({ scheme: 'api-key' })).toEqual({});
  expect(resolveAuth({ scheme: 'basic' })).toEqual({});
});

test('resolveAuth picks the bearer scheme by default', () => {
  expect(resolveAuth({ token: 'tok' })).toEqual({ Authorization: 'Bearer tok' });
});

test('config reads maxRetries from env with default 2', () => {
  const orig = process.env.API_REQUEST_MAX_RETRIES;
  process.env.API_REQUEST_MAX_RETRIES = '5';
  const cfg = loadConfig();
  expect(cfg.maxRetries).toBe(5);
  if (orig !== undefined) process.env.API_REQUEST_MAX_RETRIES = orig;
  else delete process.env.API_REQUEST_MAX_RETRIES;
});

test('config falls back to maxRetries 2 when unset', () => {
  const orig = process.env.API_REQUEST_MAX_RETRIES;
  delete process.env.API_REQUEST_MAX_RETRIES;
  const cfg = loadConfig();
  expect(cfg.maxRetries).toBe(2);
  if (orig !== undefined) process.env.API_REQUEST_MAX_RETRIES = orig;
});

test('config reads retryDelayMs from env with default 1000', () => {
  const orig = process.env.API_REQUEST_RETRY_DELAY_MS;
  process.env.API_REQUEST_RETRY_DELAY_MS = '2000';
  const cfg = loadConfig();
  expect(cfg.retryDelayMs).toBe(2000);
  if (orig !== undefined) process.env.API_REQUEST_RETRY_DELAY_MS = orig;
  else delete process.env.API_REQUEST_RETRY_DELAY_MS;
});

test('config falls back to retryDelayMs 1000 when unset', () => {
  const orig = process.env.API_REQUEST_RETRY_DELAY_MS;
  delete process.env.API_REQUEST_RETRY_DELAY_MS;
  const cfg = loadConfig();
  expect(cfg.retryDelayMs).toBe(1000);
  if (orig !== undefined) process.env.API_REQUEST_RETRY_DELAY_MS = orig;
});
