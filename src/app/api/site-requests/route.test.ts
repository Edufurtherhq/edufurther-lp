import { TRAP } from '@/lib/siteRequests';
import { mockBackend } from '@/test/backend';
import { POST } from './route';

const isRobot = vi.hoisted(() => vi.fn());
vi.mock('@/lib/botCheck', () => ({ isRobot }));

const { fetch: backend, logged } = mockBackend({ PAID_TEASER_ENABLED: 'true' });
beforeEach(() => {
  isRobot.mockReset().mockResolvedValue(false);
  backend.mockResolvedValue(new Response(null, { status: 202 }));
});

const form = { kind: 'paid_interest', name: 'Amaka Example', email: 'amaka@example.com' };
const HEADERS = {
  host: 'site.example',
  origin: 'https://site.example',
  'content-type': 'application/json',
};
/** Not a real Request: its Headers would drop host and origin, which only a browser may set. */
const send = (body: unknown, headers: Record<string, string> = {}) =>
  POST({
    headers: new Map(Object.entries({ ...HEADERS, ...headers })),
    text: async () => (typeof body === 'string' ? body : JSON.stringify(body)),
  } as unknown as Request);

describe('POST /api/site-requests', () => {
  it('passes a form on with the secret and the visitor it came from', async () => {
    const response = await send(form, { 'x-forwarded-for': '203.0.113.7, 10.0.0.1' });
    expect(response.status).toBe(202);
    const [url, request] = backend.mock.calls[0]!;
    expect(url).toBe('https://api.example.com/api/v1/site/requests');
    expect(request.headers).toMatchObject({
      'X-EduFurther-Proxy-Secret': 'test-only',
      'X-Forwarded-For': '203.0.113.7',
    });
    expect(JSON.parse(request.body)).toEqual(form);
  });

  it.each([
    ['another site', form, { origin: 'https://evil.example' }, 403],
    ['no site at all', form, { origin: '' }, 403],
    ['a plain form post', form, { 'content-type': 'text/plain' }, 400],
    ['something that is not JSON', '{', {}, 400],
    ['an empty answer', 'null', {}, 400],
    ['a list', '[]', {}, 400],
    ['far too much', { ...form, reason: 'x'.repeat(13_000) }, {}, 400],
    ['a form we do not have', { ...form, kind: 'constructor' }, {}, 404],
    ['a form that is switched off', { ...form, kind: 'nomination' }, {}, 404],
  ])('refuses %s', async (_, body, headers, status) => {
    expect((await send(body, headers)).status).toBe(status);
    expect(backend).not.toHaveBeenCalled();
    expect(isRobot).not.toHaveBeenCalled();
  });

  it('checks the form again, whatever the browser said', async () => {
    const response = await send({ ...form, email: 'amaka' });
    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({
      errors: { email: 'Enter an email like name@example.com' },
    });
    expect(backend).not.toHaveBeenCalled();
    // Each one is billed, so a mistake never costs one.
    expect(isRobot).not.toHaveBeenCalled();
  });

  it('refuses a robot that fills the form in like a person, and logs nothing it typed', async () => {
    const warned = vi.spyOn(console, 'warn').mockImplementation(() => {});
    isRobot.mockResolvedValue(true);
    expect((await send(form)).status).toBe(403);
    expect(backend).not.toHaveBeenCalled();
    expect(warned.mock.calls).toEqual([['Site request refused, from a robot: paid_interest']]);
    warned.mockRestore();
  });

  it('tells a robot it worked, and sends nothing', async () => {
    expect((await send({ ...form, [TRAP]: 'https://spam.example' })).status).toBe(202);
    expect(backend).not.toHaveBeenCalled();
  });

  it('says which field the backend refused, in our own words', async () => {
    const errors = [{ pointer: '/email', detail: 'internal words' }];
    backend.mockResolvedValue(Response.json({ errors }, { status: 422 }));
    const response = await send(form);
    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({
      errors: { email: 'Enter an email like name@example.com' },
    });
  });

  it('passes on when to try again', async () => {
    backend.mockResolvedValue(
      new Response(null, { status: 429, headers: { 'Retry-After': '3600' } }),
    );
    const response = await send(form);
    expect(response.status).toBe(429);
    expect(response.headers.get('Retry-After')).toBe('3600');
  });

  it.each([
    ['is down', () => Promise.resolve(new Response(null, { status: 503 }))],
    ['refuses without saying why', () => Promise.resolve(new Response('no', { status: 422 }))],
    ['cannot be reached', () => Promise.reject(new TypeError('amaka@example.com'))],
  ])('fails when the backend %s, and logs nothing anyone typed', async (_, answer) => {
    backend.mockImplementation(answer);
    expect((await send(form)).status).toBe(502);
    expect(logged).toHaveBeenCalledOnce();
    expect(JSON.stringify(logged.mock.calls)).not.toContain('amaka');
  });

  it('fails when there is no backend', async () => {
    vi.stubEnv('BACKEND_URL', '');
    expect((await send(form)).status).toBe(502);
  });
});
