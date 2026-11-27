import { test, expect } from '../fixtures/api-fixtures';
import { redactHeaders, log, info, warn, error, redactUrl } from './logger';

/**
 * Unit tests for the structured logger. No network required.
 *
 * Verifies: JSON output, consistent levels, correlation ID on every event,
 * and redaction of secret headers (5.10 never-log-secrets).
 */

test('redactHeaders replaces Authorization with [REDACTED]', () => {
  const out = redactHeaders({ Authorization: 'Bearer secret-token', 'Content-Type': 'application/json' });
  expect(out).toEqual({
    Authorization: '[REDACTED]',
    'Content-Type': 'application/json',
  });
});

test('redactHeaders replaces X-API-Key with [REDACTED]', () => {
  const out = redactHeaders({ 'X-API-Key': 'key-123', Accept: 'application/json' });
  expect(out).toEqual({
    'X-API-Key': '[REDACTED]',
    Accept: 'application/json',
  });
});

test('redactHeaders returns undefined for undefined input', () => {
  expect(redactHeaders(undefined)).toBeUndefined();
});

test('redactHeaders is case-insensitive for authorization', () => {
  const out = redactHeaders({ authorization: 'Bearer abc' });
  expect(out).toEqual({ authorization: '[REDACTED]' });
});

test('info emits a structured JSON event with correlation id', () => {
  const events: string[] = [];
  const origWrite = process.stdout.write;
  process.stdout.write = (chunk: string) => { events.push(chunk); return true; };
  try {
    info('cid-123', 'api.get', 'request.start', { method: 'GET', url: 'http://localhost:3000/health' });
  } finally {
    process.stdout.write = origWrite;
  }
  const parsed = JSON.parse(events.join(''));
  expect(parsed.level).toBe('info');
  expect(parsed.cid).toBe('cid-123');
  expect(parsed.op).toBe('api.get');
  expect(parsed.msg).toBe('request.start');
  expect(parsed.method).toBe('GET');
  expect(parsed.url).toBe('http://localhost:3000/health');
  expect(parsed.ts).toBeDefined();
});

test('error emits error-level event', () => {
  const events: string[] = [];
  const origWrite = process.stdout.write;
  process.stdout.write = (chunk: string) => { events.push(chunk); return true; };
  try {
    error('cid-999', 'api.post', 'request.error', { error: 'ECONNREFUSED', errorType: 'Error' });
  } finally {
    process.stdout.write = origWrite;
  }
  const parsed = JSON.parse(events.join(''));
  expect(parsed.level).toBe('error');
  expect(parsed.cid).toBe('cid-999');
  expect(parsed.error).toBe('ECONNREFUSED');
});

test('warn emits warn-level event', () => {
  const events: string[] = [];
  const origWrite = process.stdout.write;
  process.stdout.write = (chunk: string) => { events.push(chunk); return true; };
  try {
    warn('cid-42', 'api.get', 'request.end', { status: 429, durationMs: 500 });
  } finally {
    process.stdout.write = origWrite;
  }
  const parsed = JSON.parse(events.join(''));
  expect(parsed.level).toBe('warn');
  expect(parsed.status).toBe(429);
  expect(parsed.durationMs).toBe(500);
});

test('redactUrl redacts secret query parameters', () => {
  expect(redactUrl('https://api.example.com/items?token=abc123&name=widget')).toBe(
    'https://api.example.com/items?token=%5BREDACTED%5D&name=widget'
  );
});

test('redactUrl redacts multiple secret keys', () => {
  expect(redactUrl('https://api.example.com/items?api_key=key-123&access_token=tok-456&foo=bar')).toBe(
    'https://api.example.com/items?api_key=%5BREDACTED%5D&access_token=%5BREDACTED%5D&foo=bar'
  );
});

test('redactUrl is case-insensitive for secret keys', () => {
  expect(redactUrl('https://api.example.com/items?API_KEY=abc')).toBe(
    'https://api.example.com/items?API_KEY=%5BREDACTED%5D'
  );
});

test('redactUrl returns non-secret URLs unchanged', () => {
  expect(redactUrl('https://api.example.com/items?page=1&limit=10')).toBe(
    'https://api.example.com/items?page=1&limit=10'
  );
});

test('redactUrl returns unparseable URLs unchanged', () => {
  expect(redactUrl('not-a-url')).toBe('not-a-url');
});
