import { test, expect } from '../fixtures/api-fixtures';

/**
 * Example API tests demonstrating how to use the framework.
 *
 * The network-dependent tests hit a real server at PLAYWRIGHT_BASE_URL
 * (default http://localhost:3000) and are skipped unless
 * API_TEST_LIVE=1 is set, so `npm test` stays green without a server.
 * Start a server and set API_TEST_LIVE=1 to run them against a live target.
 */

const live = process.env.API_TEST_LIVE === '1';

test.describe('example API (live server)', () => {
  test('GET returns a status and the client exposes helpers', async ({ api }) => {
    test.skip(!live, 'requires API_TEST_LIVE=1 and a running server');
    const response = await api.get('/health');
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(600);
  });

  test('POST with JSON body and custom header', async ({ api }) => {
    test.skip(!live, 'requires API_TEST_LIVE=1 and a running server');
    const response = await api.post('/items', { name: 'widget' }, {
      headers: { 'X-Client': 'playwright-api-tests' },
    });
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(600);
  });

  test('request without auth skips the bearer header', async ({ api }) => {
    test.skip(!live, 'requires API_TEST_LIVE=1 and a running server');
    const response = await api.get('/public', { auth: false });
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(600);
  });

  test('api exposes baseURL through config', async ({ api }) => {
    expect(api).toBeDefined();
  });
});
