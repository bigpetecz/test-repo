import { expect, test } from '@playwright/test';

test('shows the status returned by the real API through the web proxy', async ({
  page,
}) => {
  const [response] = await Promise.all([
    page.waitForResponse('/api/health'),
    page.goto('/'),
  ]);

  expect(response.request().method()).toBe('GET');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^application\/json\b/);
  expect(await response.json()).toStrictEqual({ status: 'ok' });
  await expect(
    page.getByRole('heading', { name: 'System health' }),
  ).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('Healthy');
});
