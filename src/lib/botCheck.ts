import 'server-only';
import { checkBotId } from 'botid/server';
import { BOT_CHECK_LEVEL } from './botCheckLevel';

/** Far longer than a check takes. Nobody waits on one that hangs. */
const TIMEOUT_MS = 5000;

/**
 * Whether the request being answered was sent by a robot. Ask last, just before the work it
 * guards: each check is billed. Its path must be in `src/instrumentation-client.ts`, or
 * everyone looks like a robot.
 *
 * When the check itself fails, the answer is no: a little junk costs less than a form nobody
 * can send.
 */
export async function isRobot(): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const { isBot } = await Promise.race([
      checkBotId({ advancedOptions: { checkLevel: BOT_CHECK_LEVEL } }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('timed out')), TIMEOUT_MS);
      }),
    ]);
    return isBot === true;
  } catch (error) {
    console.error(`Robot check failed, let through: ${String(error)}`);
    return false;
  } finally {
    clearTimeout(timer);
  }
}
