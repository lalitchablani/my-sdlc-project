/**
 * Playwright test fixtures for API tests.
 *
 * Provides an `api` fixture (an ApiClient) bound to Playwright's built-in
 * `request` APIRequestContext. Tests can override auth per-request through
 * the client.
 */

import type { APIRequestContext } from '@playwright/test';
import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../helpers/api-client';

export interface ApiFixtures {
  api: ApiClient;
}

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    const client = new ApiClient(request);
    await use(client);
  },
});

export { expect };
export type { APIRequestContext };
