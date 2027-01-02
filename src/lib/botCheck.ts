import 'server-only';
import { checkBotId } from 'botid/server';
import { siteIsDev } from '@/lib/config/env';
import { BOT_CHECK_LEVEL } from './botCheckLevel';
import { inTime } from './utils/inTime';

/** Far longer than a check takes. Nobody waits on one that hangs. */
const TIMEOUT_MS = 5000;
/** What the check adds to a request in the browser. */
const PROOF_HEADER = 'x-is-human';

/**
 * Whether the request being answered was sent by a robot. Ask last, just before the work it
 * guards: each check is billed. One without the browser's part is refused for free. Its path
 * must be in `src/instrumentation-client.ts`, or everyone looks like a robot.
 *
 * When the check itself fails, the answer is no, and the logs say so: a little junk costs less
 * than a form nobody can send.
 */
export async function isRobot(headers: Headers): Promise<boolean> {
  if (!siteIsDev() && !headers.get(PROOF_HEADER)) return true;
  try {
    const check = checkBotId({ advancedOptions: { checkLevel: BOT_CHECK_LEVEL } });
    const { isBot } = await inTime(check, TIMEOUT_MS);
    // An error of Vercel's arrives as an answer without one.
    if (typeof isBot !== 'boolean') throw new Error('no answer');
    return isBot;
  } catch (error) {
    console.error(`Robot check failed, let through: ${String(error)}`);
    return false;
  }
}
