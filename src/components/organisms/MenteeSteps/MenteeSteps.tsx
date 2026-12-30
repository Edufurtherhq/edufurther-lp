import { Button } from '@/components/atoms/Button/Button';
import { DEMO_MENTORS, MENTEE_STEPS, MENTEE_STEPS_TITLE } from '@/content/mentees';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import { signup } from '@/lib/links';
import { StepDemo } from '../StepDemo/StepDemo';
import { BookScreen, MeetScreen, PickScreen, SignUpScreen } from './screens';

/** How a mentee gets from sign-up to a first call. */
export function MenteeSteps({ mentors }: { mentors: readonly Mentor[] }) {
  const people = DEMO_MENTORS.map((who) => ({
    ...who,
    photo: mentors.find(({ handle }) => handle === who.handle)?.photo ?? null,
  }));
  const first = people[0]!;
  return (
    <StepDemo
      title={MENTEE_STEPS_TITLE}
      address="app.edufurther.org"
      steps={[
        { ...MENTEE_STEPS.signUp, screen: <SignUpScreen /> },
        { ...MENTEE_STEPS.pick, screen: <PickScreen people={people} /> },
        { ...MENTEE_STEPS.book, screen: <BookScreen who={first} /> },
        { ...MENTEE_STEPS.meet, screen: <MeetScreen who={first} /> },
      ]}
    >
      <Button href={signup('mentee')} {...cta('how_sign_up', 'signup_mentee')}>
        Sign up for free
      </Button>
      <p>Takes under a minute</p>
    </StepDemo>
  );
}
