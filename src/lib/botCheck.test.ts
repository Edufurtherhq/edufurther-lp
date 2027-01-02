import { isRobot } from './botCheck';

const checkBotId = vi.hoisted(() => vi.fn());
vi.mock('botid/server', () => ({ checkBotId }));

const logged = vi.spyOn(console, 'error').mockImplementation(() => {});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  logged.mockClear();
  checkBotId.mockReset();
});

const fromBrowser = new Headers({ 'x-is-human': '{}' });

describe('isRobot', () => {
  it.each([true, false])('says what the check says: %s', async (isBot) => {
    checkBotId.mockResolvedValue({ isBot });
    expect(await isRobot(fromBrowser)).toBe(isBot);
    expect(checkBotId).toHaveBeenCalledWith({ advancedOptions: { checkLevel: 'deepAnalysis' } });
    expect(logged).not.toHaveBeenCalled();
  });

  it('knows a script that is no browser without paying to ask', async () => {
    expect(await isRobot(new Headers())).toBe(true);
    expect(checkBotId).not.toHaveBeenCalled();
  });

  it('asks for no proof in development, where the browser adds none', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    checkBotId.mockResolvedValue({ isBot: false });
    expect(await isRobot(new Headers())).toBe(false);
  });

  it.each([
    ['is down', () => Promise.reject(new Error('no token'))],
    ['answers with an error', () => Promise.resolve({ isBot: undefined })],
  ])('lets people through when the check %s, and says so in the logs', async (_, answer) => {
    checkBotId.mockImplementation(answer);
    expect(await isRobot(fromBrowser)).toBe(false);
    expect(logged).toHaveBeenCalledOnce();
  });

  it('waits no longer than five seconds', async () => {
    vi.useFakeTimers();
    checkBotId.mockReturnValue(new Promise(() => {}));
    const answer = isRobot(fromBrowser);
    await vi.advanceTimersByTimeAsync(5000);
    expect(await answer).toBe(false);
  });
});
