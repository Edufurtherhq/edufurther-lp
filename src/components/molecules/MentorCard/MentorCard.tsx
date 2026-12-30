import { Chip } from '@/components/atoms/Chip/Chip';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Portrait } from '@/components/atoms/Portrait/Portrait';
import { Rating } from '@/components/molecules/Rating/Rating';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor, MentorStory } from '@/lib/backend';
import { formatNumber } from '@/lib/format';
import { mentorProfile } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import styles from './MentorCard.module.css';

type MentorCardProps =
  /** story: their photo, then their own words and what they have done. */
  | { variant: 'story'; mentor: MentorStory }
  /** compact: one of many, small. */
  | { variant: 'compact'; mentor: Mentor };

// As wide as each is drawn: a square photo cropped to the card's height, and one of 6, of 3,
// then most of the screen.
const SIZES = {
  story: '(max-width: 640px) 128px, 390px',
  compact: '(max-width: 640px) 70vw, (max-width: 1000px) 31vw, 200px',
};
const AREAS_SHOWN = 2;

const count = (n: number, one: string) => `${formatNumber(n)} ${n === 1 ? one : `${one}s`}`;
const join = (parts: (string | null)[], by: string) => parts.filter(Boolean).join(by);

/** A mentor, linking to their profile in the app. What a profile leaves out is left out here. */
export function MentorCard({ mentor, variant }: MentorCardProps) {
  const { photo, initials, focus, country, degree, field, school } = mentor;
  const study = join([degree, field], ', ');
  // The link is the name alone, stretched over the card, so it is read out short.
  const name = (
    <h3 className={styles.name}>
      <a
        href={mentorProfile(mentor.handle)}
        className={cx('card-link', styles.link)}
        {...cta('mentor_card', 'profile')}
      >
        {mentor.name}
      </a>
    </h3>
  );
  return (
    <article className={cx(styles.card, styles[variant])}>
      <div className={styles.photo}>
        <Portrait
          src={photo}
          initials={initials}
          focus={focus}
          sizes={SIZES[variant]}
          className={styles.portrait}
        />
      </div>
      {variant === 'story' ? (
        <>
          <div className={styles.words}>
            {name}
            {(study || school) && (
              <p className={styles.study}>
                {study}
                {study && school && ' · '}
                {school && <b>{school}</b>}
              </p>
            )}
            {country && (
              <p className={styles.place}>
                <Chip tone="photo" icon="location_on">
                  {country}
                </Chip>
              </p>
            )}
          </div>
          <Story mentor={mentor} />
        </>
      ) : (
        <>
          <div className={styles.top}>
            {name}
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
    </article>
  );
}

/** Their words, what backs them up, and what to ask about. */
function Story({ mentor: { intro, award, sessions, rating, areas } }: { mentor: MentorStory }) {
  const more = areas.length - AREAS_SHOWN;
  return (
    <div className={styles.more}>
      {intro && <p className={styles.intro}>{intro}</p>}
      {(award || sessions > 0) && (
        <ul className={styles.proof}>
          {award && (
            <li>
              <Icon name="workspace_premium" size={18} className={styles.sign} />
              {award}
            </li>
          )}
          {sessions > 0 && (
            <li>
              <Icon name="forum" size={18} className={styles.sign} />
              {count(sessions, 'session')} held
              {rating !== null && <Rating value={rating} />}
            </li>
          )}
        </ul>
      )}
      {areas.length > 0 && (
        <div className={styles.areas}>
          <p>Can help with</p>
          <ul>
            {areas.slice(0, AREAS_SHOWN).map((area) => (
              <li key={area}>
                <Chip tone="blue">{area}</Chip>
              </li>
            ))}
            {more > 0 && (
              <li>
                <Chip tone="quiet">+{more} more</Chip>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
