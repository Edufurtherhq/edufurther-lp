/**
 * A backend that answers with whatever the test gives `fetch`. Also holds what was logged.
 * Call it once, at the top of a test file.
 */
export function mockBackend(env: Record<string, string> = {}) {
  const fetch = vi.fn();
  const logged = vi.spyOn(console, 'error').mockImplementation(() => {});
  beforeEach(() => {
    vi.stubGlobal('fetch', fetch);
    vi.stubEnv('BACKEND_URL', 'https://api.example.com');
    vi.stubEnv('EDGE_PROXY_SECRET', 'test-only');
    for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    fetch.mockReset();
    logged.mockClear();
  });
  return { fetch, logged };
}
