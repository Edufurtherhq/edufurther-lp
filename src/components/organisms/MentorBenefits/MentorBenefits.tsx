import type { ReactNode } from 'react';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Looping } from '@/components/atoms/Looping/Looping';
import { BENEFITS, PAID_EXAMPLE, SKILLS } from '@/content/mentors';
import { PAID_INTEREST } from '@/content/requests';
import type { Mentor, Review } from '@/lib/backend';
import { busiest, mostReviewed } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import { RequestButton } from '../SiteRequestForm/RequestButton';
import { Community, ImpactFeed, ProfileCard } from './scenes';
import styles from './MentorBenefits.module.css';

type BenefitProps = {
  title: string;
  body: string;
  label?: string;
  /** Half the row, not a third. */
  wide?: boolean;
  /** Its words a size up. */
  big?: boolean;
  dark?: boolean;
  /** Above the title, in place of the label. */
  chip?: ReactNode;
  /** Under everything. */
  action?: ReactNode;
  /** A picture of it, at its foot. */
  children: ReactNode;
};

function Benefit({ title, body, label, wide, big, dark, chip, action, children }: BenefitProps) {
  return (
    <li className={cx(styles.card, wide && styles.wide, big && styles.big, dark && styles.dark)}>
      {chip}
      {label && <p className={cx('eyebrow', styles.label)}>{label}</p>}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
      <div aria-hidden="true" className={styles.scene}>
        {children}
      </div>
      {action}
    </li>
  );
}

type MentorBenefitsProps = {
  mentors: readonly Mentor[];
  reviews: readonly Review[];
  /** Says that paid sessions are coming, and takes the emails of who wants to know. */
  paid?: boolean;
};

/** What mentoring gives back. Everyone shown is a live mentor, and every quote a real review. */
export function MentorBenefits({ mentors, reviews, paid }: MentorBenefitsProps) {
  const inOpening = busiest(mentors, reviews).map(({ mentor }) => mentor);
  const best = mostReviewed(mentors, reviews, inOpening);
  const others = reviews.filter((one) => !best?.reviews.includes(one));
  return (
    <Section
      ground="subtle"
      size="md"
      eyebrow="What’s in it for you"
      title={['Good for them.', { text: 'Good for you.', tone: 'action' }]}
    >
      <Looping label="Benefits" className={styles.loop} buttonBelow>
        <ul className={styles.bento}>
          <Benefit wide big {...BENEFITS.credibility}>
            {best && <ProfileCard {...best} />}
          </Benefit>
          <Benefit wide big {...BENEFITS.community}>
            <Community mentors={mentors} />
          </Benefit>
          {/* Without the last card, these two share the row. */}
          <Benefit wide={!paid} {...BENEFITS.impact}>
            <ImpactFeed reviews={others} />
          </Benefit>
          <Benefit wide={!paid} {...BENEFITS.growth}>
            <div className={styles.skills}>
              {SKILLS.map(({ icon, name, tone }, i) => (
                <span key={name} className="motion-loop motion-float" style={motionDelay(-1.5 * i)}>
                  <Chip tone={tone} size="lg" icon={icon}>
                    {name}
                  </Chip>
                </span>
              ))}
            </div>
          </Benefit>
          {paid && (
            <Benefit
              dark
              {...BENEFITS.paid}
              chip={<Chip tone="live">Coming soon</Chip>}
              action={
                <RequestButton form={PAID_INTEREST} variant="primary-on-dark" size="sm">
                  {PAID_INTEREST.send}
                </RequestButton>
              }
            >
              <div className={styles.paid}>
                <span className={styles.offer}>{PAID_EXAMPLE.name}</span>
                <b className={styles.what}>{PAID_EXAMPLE.what}</b>
              </div>
            </Benefit>
          )}
        </ul>
      </Looping>
    </Section>
  );
}
