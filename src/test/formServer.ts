/** Our own server, as a form in the browser sees it: it takes everything until told otherwise. */
export function mockFormServer() {
  const server = vi.fn();
  beforeEach(() => {
    vi.stubGlobal('fetch', server);
    // jsdom has none, and a form that could not be sent scrolls back to its top.
    Element.prototype.scrollIntoView = vi.fn();
    server.mockResolvedValue(new Response(null, { status: 202 }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
    server.mockReset();
  });
  return server;
}
