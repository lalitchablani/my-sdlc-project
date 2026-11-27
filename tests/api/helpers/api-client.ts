/**
 * API client wrapper around Playwright's APIRequestContext.
 *
 * Reads config from env (base URL, bearer token, timeout) and exposes typed
 * request methods. Every request is instrumented: a correlation ID is created
 * at the boundary, attached to every log line, and latency + errors are logged
 * as structured events (5.8, 5.9, 5.14). Secrets are never logged (5.10).
 * Retryable failures (429, 500, 502, 503) are retried per the contract.
 */

import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { loadConfig } from './config';
import { resolveAuth } from './auth';
import { info, warn, error, log, redactHeaders, redactUrl } from './logger';

export interface RequestOptions {
  headers?: Record<string, string>;
  auth?: boolean; // when false, skips auth header for this request
  cid?: string; // correlation id; generated per request when absent
  // Any additional Playwright request options (e.g. `data`, `form`) are
  // passed through to the underlying request method.
  [key: string]: unknown;
}

export interface RequestContext {
  cid: string;
  method: string;
  url: string;
  startedAt: number;
  attempt: number;
}

/** Status codes the client retries (per the documented contract). */
const RETRYABLE_STATUS = new Set([429, 500, 502, 503]);

/** Generate a correlation id if none is supplied. */
function correlationId(options: RequestOptions): string {
  return options.cid ?? (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
}

/** Sleep for a given number of milliseconds. */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Build a base context object for structured log events. */
function baseCtx(ctx: RequestContext): Record<string, unknown> {
  return {
    method: ctx.method,
    url: redactUrl(ctx.url),
    durationMs: Date.now() - ctx.startedAt,
    attempt: ctx.attempt,
  };
}

export class ApiClient {
  private readonly baseURL: string;
  private readonly apiToken: string | undefined;
  private readonly timeout: number;
  private readonly maxRetries: number;
  private readonly retryDelayMs: number;
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    const cfg = loadConfig();
    this.baseURL = cfg.baseURL;
    this.apiToken = cfg.apiToken;
    this.timeout = cfg.requestTimeoutMs;
    this.maxRetries = cfg.maxRetries;
    this.retryDelayMs = cfg.retryDelayMs;
    this.request = request;
  }

  private headers(extra: Record<string, string> = {}, skipAuth = false): Record<string, string> {
    const headers: Record<string, string> = { ...extra };
    if (!skipAuth && this.apiToken) {
      Object.assign(headers, resolveAuth({ scheme: 'bearer', token: this.apiToken }));
    }
    return headers;
  }

  private url(path: string): string {
    return `${this.baseURL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
  }

  /** Log the start of a request at the boundary. URL is redacted (5.10). */
  private logStart(ctx: RequestContext): void {
    info(ctx.cid, `${ctx.method} ${redactUrl(ctx.url)}`, 'request.start', {
      ...baseCtx(ctx),
    });
  }

  /** Log the outcome of a request at the boundary. URL is redacted (5.10). */
  private logEnd(ctx: RequestContext, status?: number, err?: Error): void {
    if (err) {
      error(
        ctx.cid,
        `${ctx.method} ${redactUrl(ctx.url)}`,
        'request.error',
        { ...baseCtx(ctx), error: err.message, errorType: err.constructor.name }
      );
      return;
    }
    // 5xx is an error-level signal per 5.8; 4xx is a warning (client error).
    const level =
      status !== undefined && status >= 500
        ? 'error'
        : status !== undefined && status >= 400
        ? 'warn'
        : 'info';
    log({
      level,
      cid: ctx.cid,
      op: `${ctx.method} ${ctx.url}`,
      msg: 'request.end',
      ...baseCtx(ctx),
      status,
    });
  }

  private async requestWithLog(
    method: string,
    path: string,
    init: RequestOptions & { headers?: Record<string, string> }
  ): Promise<APIResponse> {
    const { cid: _cid, auth: _auth, ...fetchInit } = init;
    const cid = correlationId(init);
    const skipAuth = init.auth === false;
    const url = this.url(path);
    const headers = this.headers(init.headers ?? {}, skipAuth);
    const ctx: RequestContext = { cid, method, url, startedAt: Date.now(), attempt: 1 };

    // Propagate correlation id as a header when not already present.
    const finalHeaders: Record<string, string> = { ...headers };
    if (!finalHeaders['x-correlation-id'] && !finalHeaders['X-Correlation-ID']) {
      finalHeaders['x-correlation-id'] = cid;
    }

    this.logStart(ctx);

    let lastResponse: APIResponse | undefined;
    let lastError: Error | undefined;

    for (let attempt = 1; attempt <= this.maxRetries + 1; attempt++) {
      ctx.attempt = attempt;
      if (attempt > 1) {
        warn(
          ctx.cid,
          `${ctx.method} ${redactUrl(ctx.url)}`,
          'request.retry',
          { ...baseCtx(ctx), delayMs: this.retryDelayMs }
        );
        await sleep(this.retryDelayMs);
      }

      try {
        const response = await this.request.fetch(url, {
          method,
          headers: finalHeaders,
          ...fetchInit,
        });
        lastResponse = response;
        this.logEnd(ctx, response.status());

        // Retryable status: loop again if attempts remain.
        if (response.status() !== undefined && RETRYABLE_STATUS.has(response.status()) && attempt <= this.maxRetries) {
          continue;
        }
        return response;
      } catch (err) {
        lastError = err as Error;
        this.logEnd(ctx, undefined, lastError);
        // Network errors are not retried; rethrow immediately.
        throw lastError;
      }
    }

    if (lastResponse) {
      this.logEnd(ctx, lastResponse.status());
      return lastResponse;
    }
    throw lastError ?? new Error(`Request failed after ${this.maxRetries + 1} attempts`);
  }

  async get(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.requestWithLog('GET', path, options);
  }

  async post(path: string, data?: unknown, options: RequestOptions = {}): Promise<APIResponse> {
    return this.requestWithLog('POST', path, { data, ...options });
  }

  async put(path: string, data?: unknown, options: RequestOptions = {}): Promise<APIResponse> {
    return this.requestWithLog('PUT', path, { data, ...options });
  }

  async patch(path: string, data?: unknown, options: RequestOptions = {}): Promise<APIResponse> {
    return this.requestWithLog('PATCH', path, { data, ...options });
  }

  async delete(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.requestWithLog('DELETE', path, options);
  }

  /** Convenience: assert the response is successful (2xx). */
  expectOk(response: APIResponse) {
    expect(response.status()).toBe(200);
  }

  /** Convenience: assert the response is a client or server error (4xx/5xx). */
  expectError(response: APIResponse) {
    expect(response.status()).toBeGreaterThanOrEqual(400);
  }

  /** Read JSON body safely (returns undefined on non-JSON / empty body). */
  async json<T = unknown>(response: APIResponse): Promise<T | undefined> {
    const contentType = response.headers()['content-type'] ?? '';
    if (!contentType.includes('application/json')) return undefined;
    return (await response.json()) as T | undefined;
  }

  /** Expose the redaction helper so tests can assert secrets are not logged. */
  static redactHeaders = redactHeaders;
}
