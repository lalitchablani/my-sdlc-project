/**
 * Authentication helpers for the API test framework.
 *
 * Supports Bearer tokens by default. The client is designed so additional
 * schemes (API key, Basic auth) can be added as new builder functions.
 */

export type AuthScheme = 'bearer' | 'api-key' | 'basic';

export interface AuthOptions {
  scheme?: AuthScheme;
  token?: string;
  username?: string;
  password?: string;
  apiKey?: string;
  apiKeyHeader?: string;
}

/** Build the Authorization header for a Bearer token. */
export function bearerAuth(token: string): Record<string, string> {
  return { Authorization: `Bearer ${token}` };
}

/** Build an API-key header. */
export function apiKeyAuth(
  apiKey: string,
  headerName = 'X-API-Key'
): Record<string, string> {
  return { [headerName]: apiKey };
}

/** Build a Basic auth header. */
export function basicAuth(username: string, password: string): Record<string, string> {
  const token = Buffer.from(`${username}:${password}`).toString('base64');
  return { Authorization: `Basic ${token}` };
}

/** Resolve headers from an AuthOptions object. */
export function resolveAuth(options: AuthOptions = {}): Record<string, string> {
  const scheme = options.scheme ?? 'bearer';

  switch (scheme) {
    case 'bearer':
      if (!options.token) return {};
      return bearerAuth(options.token);
    case 'api-key':
      if (!options.apiKey) return {};
      return apiKeyAuth(options.apiKey, options.apiKeyHeader);
    case 'basic':
      if (!options.username || !options.password) return {};
      return basicAuth(options.username, options.password);
    default:
      return {};
  }
}
