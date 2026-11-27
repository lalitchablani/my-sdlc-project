/**
 * Structured logger for the API test framework.
 *
 * Emits one JSON object per line with a consistent schema so logs can be
 * parsed by log collectors. Never logs secrets: the Authorization header,
 * bearer tokens, API keys and passwords are redacted (5.10).
 *
 * Levels: info (flow), warn (recoverable), error (needs action).
 */

export type LogLevel = 'info' | 'warn' | 'error';

export interface LogEvent {
  level: LogLevel;
  ts: string;
  cid: string; // correlation id
  op: string;  // operation name, e.g. 'api.get'
  msg: string;
  [key: string]: unknown;
}

/** Headers that must never be logged in full. */
const REDACTED_HEADERS = new Set([
  'authorization',
  'x-api-key',
  'proxy-authorization',
]);

/** Query parameter keys whose values are secrets and must be redacted in URLs. */
const REDACTED_QUERY_KEYS = new Set([
  'token',
  'access_token',
  'refresh_token',
  'api_key',
  'apikey',
  'key',
  'secret',
  'password',
  'passwd',
  'client_secret',
]);

/** Redact a headers object so secret headers are replaced with [REDACTED]. */
export function redactHeaders(
  headers: Record<string, string> | undefined
): Record<string, string> | undefined {
  if (!headers) return undefined;
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    out[key] = REDACTED_HEADERS.has(key.toLowerCase()) ? '[REDACTED]' : value;
  }
  return out;
}

/** Redact secret query parameter values in a URL so they never appear in logs. */
export function redactUrl(url: string): string {
  try {
    const u = new URL(url);
    for (const key of u.searchParams.keys()) {
      if (REDACTED_QUERY_KEYS.has(key.toLowerCase())) {
        u.searchParams.set(key, '[REDACTED]');
      }
    }
    return u.toString();
  } catch {
    // If the URL is not parseable, return it unchanged rather than breaking logging.
    return url;
  }
}

/** Emit a structured log event as a single JSON line. */
export function log(event: Omit<LogEvent, 'ts'> & { ts?: string }): void {
  const line: LogEvent = {
    level: (event.level ?? 'info') as LogLevel,
    ts: event.ts ?? new Date().toISOString(),
    cid: (event.cid ?? '') as string,
    op: (event.op ?? 'unknown') as string,
    msg: (event.msg ?? '') as string,
  };
  for (const [key, value] of Object.entries(event)) {
    if (key !== 'level' && key !== 'ts' && key !== 'cid' && key !== 'op' && key !== 'msg') {
      (line as Record<string, unknown>)[key] = value;
    }
  }
  process.stdout.write(JSON.stringify(line) + '\n');
}

/** Convenience: info-level event. */
export function info(cid: string, op: string, msg: string, ctx?: Record<string, unknown>) {
  log({ level: 'info', cid, op, msg, ...(ctx ?? {}) });
}

/** Convenience: warn-level event. */
export function warn(cid: string, op: string, msg: string, ctx?: Record<string, unknown>) {
  log({ level: 'warn', cid, op, msg, ...(ctx ?? {}) });
}

/** Convenience: error-level event (needs action). */
export function error(cid: string, op: string, msg: string, ctx?: Record<string, unknown>) {
  log({ level: 'error', cid, op, msg, ...(ctx ?? {}) });
}
