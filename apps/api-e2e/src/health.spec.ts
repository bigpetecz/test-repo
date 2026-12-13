import { expect, test } from '@playwright/test';

test('returns the health contract from the running backend', async ({
  request,
}) => {
  const response = await request.get('/api/health');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^application\/json\b/);
  expect(await response.json()).toStrictEqual({ status: 'ok' });
});
