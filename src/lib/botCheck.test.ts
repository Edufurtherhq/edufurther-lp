import { isRobot } from './botCheck';

const checkBotId = vi.hoisted(() => vi.fn());
vi.mock('botid/server', () => ({ checkBotId }));

const logged = vi.spyOn(console, 'error').mockImplementation(() => {});
afterEach(() => {
  vi.useRealTimers();
  logged.mockClear();
});

describe('isRobot', () => {
  it.each([true, false])('says what the check says: %s', async (isBot) => {
    checkBotId.mockResolvedValue({ isBot });
    expect(await isRobot()).toBe(isBot);
    expect(checkBotId).toHaveBeenLastCalledWith({
      advancedOptions: { checkLevel: 'deepAnalysis' },
    });
  });

  it('lets people through when the check is down, and says so in the logs', async () => {
    checkBotId.mockRejectedValue(new Error('no token'));
    expect(await isRobot()).toBe(false);
    expect(logged).toHaveBeenCalledOnce();
  });

  it('lets people through when the check answers with something else', async () => {
    checkBotId.mockResolvedValue({ isBot: undefined });
    expect(await isRobot()).toBe(false);
  });

  it('waits no longer than five seconds', async () => {
    vi.useFakeTimers();
    checkBotId.mockReturnValue(new Promise(() => {}));
    const answer = isRobot();
    await vi.advanceTimersByTimeAsync(5000);
    expect(await answer).toBe(false);
  });
});
