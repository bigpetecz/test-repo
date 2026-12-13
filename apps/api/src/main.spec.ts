import { FastifyAdapter } from '@nestjs/platform-fastify';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const { create, listen, setGlobalPrefix } = vi.hoisted(() => {
  const listen = vi.fn().mockResolvedValue(undefined);
  const setGlobalPrefix = vi.fn();
  const getUrl = vi.fn().mockResolvedValue('http://127.0.0.1:3000');
  const create = vi.fn().mockResolvedValue({ getUrl, listen, setGlobalPrefix });

  return { create, listen, setGlobalPrefix };
});

vi.mock('@nestjs/core', () => ({ NestFactory: { create } }));

beforeEach(() => {
  vi.clearAllMocks();
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

it('starts the API on loopback by default', async () => {
  vi.stubEnv('HOST', undefined);
  vi.stubEnv('PORT', undefined);

  await import('./main.js');

  await vi.waitFor(() =>
    expect(listen).toHaveBeenCalledWith(3000, '127.0.0.1'),
  );
  expect(create).toHaveBeenCalledWith(
    expect.any(Function),
    expect.any(FastifyAdapter),
  );
  expect(setGlobalPrefix).toHaveBeenCalledWith('api');
});

it('uses the configured host and port', async () => {
  vi.stubEnv('HOST', '0.0.0.0');
  vi.stubEnv('PORT', '3005');

  await import('./main.js');

  await vi.waitFor(() => expect(listen).toHaveBeenCalledWith(3005, '0.0.0.0'));
});
