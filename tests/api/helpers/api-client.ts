/**
 * API client wrapper around Playwright's APIRequestContext.
 *
 * Reads config from env (base URL, bearer token, timeout) and exposes typed
 * request methods. Tests can pass extra headers per request, and the client
 * merges them over the configured auth header.
 */

import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { loadConfig } from './config';
import { resolveAuth } from './auth';

export interface RequestOptions {
  headers?: Record<string, string>;
  auth?: boolean; // when false, skips auth header for this request
  // Any additional Playwright request options (e.g. `data`, `form`) are
  // passed through to the underlying request method.
  [key: string]: unknown;
}

export class ApiClient {
  private readonly baseURL: string;
  private readonly apiToken: string | undefined;
  private readonly timeout: number;
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    const cfg = loadConfig();
    this.baseURL = cfg.baseURL;
    this.apiToken = cfg.apiToken;
    this.timeout = cfg.requestTimeoutMs;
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

  async get(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.get(this.url(path), {
      headers: this.headers(options.headers, options.auth === false),
      ...options,
    });
  }

  async post(path: string, data?: unknown, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.post(this.url(path), {
      data,
      headers: this.headers(options.headers, options.auth === false),
      ...options,
    });
  }

  async put(path: string, data?: unknown, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.put(this.url(path), {
      data,
      headers: this.headers(options.headers, options.auth === false),
      ...options,
    });
  }

  async patch(path: string, data?: unknown, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.patch(this.url(path), {
      data,
      headers: this.headers(options.headers, options.auth === false),
      ...options,
    });
  }

  async delete(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.delete(this.url(path), {
      headers: this.headers(options.headers, options.auth === false),
      ...options,
    });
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
}
