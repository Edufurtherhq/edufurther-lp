import { initBotId } from 'botid/client/core';
import { BOT_CHECK_LEVEL } from '@/lib/botCheckLevel';
import { REQUESTS_PATH } from '@/lib/siteRequests';

/** Every address `isRobot` guards. Nothing more loads until someone sends a form. */
initBotId({
  protect: [
    { path: REQUESTS_PATH, method: 'POST', advancedOptions: { checkLevel: BOT_CHECK_LEVEL } },
  ],
});
