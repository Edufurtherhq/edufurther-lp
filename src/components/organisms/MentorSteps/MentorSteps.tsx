import { Button } from '@/components/atoms/Button/Button';
import { ButtonNote } from '@/components/molecules/ButtonNote/ButtonNote';
import { APPLY, HOW_ID, MENTOR_STEPS, MENTOR_STEPS_TITLE } from '@/content/mentors';
import { cta } from '@/lib/analytics/ctaClicks';
import { APP_HOST } from '@/lib/config/env';
import { signup } from '@/lib/links';
import { StepDemo } from '../StepDemo/StepDemo';
import { ApplyScreen, FirstMenteeScreen, HoursScreen, ReviewScreen } from './screens';
import styles from './screens.module.css';

/** How someone goes from applying to their first call. */
export function MentorSteps() {
  return (
    <StepDemo
      id={HOW_ID}
      className={styles.demo}
      title={MENTOR_STEPS_TITLE}
      address={APP_HOST}
      steps={[
        { ...MENTOR_STEPS.apply, screen: <ApplyScreen /> },
        { ...MENTOR_STEPS.review, screen: <ReviewScreen /> },
        { ...MENTOR_STEPS.hours, screen: <HoursScreen /> },
        { ...MENTOR_STEPS.meet, screen: <FirstMenteeScreen /> },
      ]}
    >
      <ButtonNote note="Four short steps">
        <Button href={signup('mentor')} {...cta('how_apply', 'signup_mentor')}>
          {APPLY}
        </Button>
      </ButtonNote>
    </StepDemo>
  );
}
