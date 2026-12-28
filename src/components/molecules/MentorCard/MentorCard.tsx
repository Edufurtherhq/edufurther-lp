import { Chip } from '@/components/atoms/Chip/Chip';
import { Portrait } from '@/components/atoms/Portrait/Portrait';
import { Rating } from '@/components/molecules/Rating/Rating';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import { formatNumber } from '@/lib/format';
import { mentorProfile } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import styles from './MentorCard.module.css';

type MentorCardProps = {
  mentor: Mentor;
  /** feature: a tall photo, where they are and what they help with. compact: a row of many. */
  variant?: 'feature' | 'compact';
};

// Matches the columns each is laid out in: 4, 2 then 1, and 6, 3 then one and a bit.
const SIZES = {
  feature: '(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 290px',
  compact: '(max-width: 640px) 70vw, (max-width: 1000px) 31vw, 200px',
};

const count = (n: number, one: string) => `${formatNumber(n)} ${n === 1 ? one : `${one}s`}`;
const join = (parts: (string | null)[], by: string) => parts.filter(Boolean).join(by);

/** A mentor, linking to their profile in the app. What a profile leaves out is left out here. */
export function MentorCard({ mentor, variant = 'feature' }: MentorCardProps) {
  const { photo, initials, focus, name, country, degree, field, school, area } = mentor;
  const study = join([degree, field], ', ');
  return (
    <a
      href={mentorProfile(mentor.handle)}
      className={cx(styles.card, styles[variant])}
      {...cta('mentor_card', 'profile')}
    >
      <div className={styles.photo}>
        <Portrait
          src={photo}
          initials={initials}
          focus={focus}
          sizes={SIZES[variant]}
          className={styles.portrait}
        />
        {variant === 'feature' && country && (
          <span className={styles.place}>
            <Chip tone="photo" icon="location_on">
              {country}
            </Chip>
          </span>
        )}
      </div>
      {variant === 'feature' ? (
        <>
          <div className={styles.words}>
            <h3 className={styles.name}>{name}</h3>
            {(study || school) && <p className={styles.study}>{join([study, school], ' · ')}</p>}
          </div>
          {area && (
            <span className={styles.area}>
              <Chip tone="soft" icon="forum">
                {area}
              </Chip>
            </span>
          )}
        </>
      ) : (
        <>
          <div className={styles.top}>
            <h3 className={styles.name}>{name}</h3>
            <Rating value={mentor.rating} />
          </div>
          {study && <p className={styles.line}>{study}</p>}
          {school && <p className={cx(styles.line, styles.school)}>{school}</p>}
          {mentor.sessions > 0 && (
            <p className={styles.meta}>
              {join(
                [
                  mentor.reviews > 0 ? count(mentor.reviews, 'review') : null,
                  count(mentor.sessions, 'session'),
                ],
                ' · ',
              )}
            </p>
          )}
        </>
      )}
    </a>
  );
}
