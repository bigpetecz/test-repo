import { act, cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './app';

function renderRoute() {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('system health', () => {
  it('shows loading until the same-origin API confirms health', async () => {
    let finish!: (response: Response) => void;
    const fetchHealth = vi.fn(
      () => new Promise<Response>((resolve) => (finish = resolve)),
    );
    vi.stubGlobal('fetch', fetchHealth);

    renderRoute();
    expect(screen.getByRole('status').textContent).toBe('Checking API…');
    expect(fetchHealth).toHaveBeenCalledWith(
      '/api/health',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );

    finish(Response.json({ status: 'ok' }));
    expect(await screen.findByText('Healthy')).toBeDefined();
  });

  it.each([
    ['HTTP error', () => Promise.resolve(new Response(null, { status: 503 }))],
    ['wrong status', () => Promise.resolve(Response.json({ status: 'down' }))],
    ['missing status', () => Promise.resolve(Response.json({}))],
    ['null response', () => Promise.resolve(Response.json(null))],
    ['primitive response', () => Promise.resolve(Response.json('ok'))],
    ['invalid JSON', () => Promise.resolve(new Response('invalid JSON'))],
    [
      'network failure',
      () => Promise.reject(new TypeError('Connection failed')),
    ],
  ] as const)('shows an alert after %s', async (_name, fetchHealth) => {
    vi.stubGlobal('fetch', vi.fn(fetchHealth));
    renderRoute();
    expect((await screen.findByRole('alert')).textContent).toBe(
      'API unavailable',
    );
  });

  it('cancels the request when the route unmounts', async () => {
    let finish!: (response: Response) => void;
    const fetchHealth = vi.fn(
      (_url: string, _options: RequestInit) =>
        new Promise<Response>((resolve) => (finish = resolve)),
    );
    vi.stubGlobal('fetch', fetchHealth);
    const { unmount } = renderRoute();
    unmount();

    expect(fetchHealth.mock.calls[0]?.[1].signal?.aborted).toBe(true);
    await act(async () => finish(Response.json({ status: 'ok' })));
  });
});
