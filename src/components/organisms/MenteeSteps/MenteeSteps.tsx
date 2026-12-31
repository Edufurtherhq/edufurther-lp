import { Button } from '@/components/atoms/Button/Button';
import { ButtonNote } from '@/components/molecules/ButtonNote/ButtonNote';
import { DEMO_GUIDE, DEMO_MENTORS, MENTEE_STEPS, MENTEE_STEPS_TITLE } from '@/content/mentees';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import { APP_HOST } from '@/lib/config/env';
import { signup } from '@/lib/links';
import { withProfile } from '@/lib/mentors';
import { StepDemo } from '../StepDemo/StepDemo';
import { BookScreen, MeetScreen, PickScreen, SignUpScreen } from './screens';

/** How a mentee gets from sign-up to a first call. */
export function MenteeSteps({ mentors }: { mentors: readonly Mentor[] }) {
  const live = withProfile(mentors);
  const guide = live(DEMO_GUIDE);
  return (
    <StepDemo
      title={MENTEE_STEPS_TITLE}
      address={APP_HOST}
      steps={[
        { ...MENTEE_STEPS.signUp, screen: <SignUpScreen /> },
        { ...MENTEE_STEPS.pick, screen: <PickScreen people={DEMO_MENTORS.map(live)} /> },
        { ...MENTEE_STEPS.book, screen: <BookScreen guide={guide} /> },
        { ...MENTEE_STEPS.meet, screen: <MeetScreen guide={guide} /> },
      ]}
    >
      <ButtonNote note="Takes under a minute">
        <Button href={signup('mentee')} {...cta('how_sign_up', 'signup_mentee')}>
          Sign up for free
        </Button>
      </ButtonNote>
    </StepDemo>
  );
}
