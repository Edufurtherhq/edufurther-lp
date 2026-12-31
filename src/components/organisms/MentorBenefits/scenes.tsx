import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Rating } from '@/components/molecules/Rating/Rating';
import { COUNTED, COUNTED_TOO } from '@/content/mentors';
import type { Mentor, Review } from '@/lib/backend';
import { formatNumber, plural } from '@/lib/format';
import { studyAt, toTravellers } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './scenes.module.css';

/* Pictures of what a mentor gets. They only move inside a Looping. */

/** The four to show in turn, by how many there are, so the same one never comes twice running. */
const TURNS: Record<number, readonly number[]> = { 2: [0, 1, 0, 1], 3: [0, 1, 2, 1] };

/** The start of a mentor's public profile, with what mentees wrote on it. */
export function ProfileCard({ mentor, reviews }: { mentor: Mentor; reviews: readonly Review[] }) {
  const turns = reviews.length > 1 ? (TURNS[reviews.length] ?? [0, 1, 2, 3]) : null;
  const quote = (i: number, key: number) => (
    <p key={key} className={styles.quote}>
      <span>“{reviews[i]!.quote}”</span>
    </p>
  );
  return (
    <div className={styles.profile}>
      <div className={styles.who}>
        <Avatar src={mentor.photo} initials={mentor.initials} alt="" size={52} />
        <div className={styles.name}>
          <b>{mentor.name}</b>
          <span className={styles.study}>{studyAt(mentor)}</span>
        </div>
        <span className={styles.rated}>
          <Rating value={mentor.rating} />
          {mentor.reviews > 0 && (
            <span className={styles.count}>
              {formatNumber(mentor.reviews)} {plural(mentor.reviews, 'review')}
            </span>
          )}
        </span>
      </div>
      <div className={styles.quotes}>
        {turns ? (
          <div className={cx('motion-loop motion-step', styles.turning)}>
            {[...turns, turns[0]!].map(quote)}
          </div>
        ) : (
          quote(0, 0)
        )}
      </div>
    </div>
  );
}

/** Where each face sits, from the left and the top, clear of the middle and of each other. */
const PLACES = [
  [15, 20],
  [47, 17],
  [84, 24],
  [18, 73],
  [55, 80],
  [86, 75],
] as const;
const inTheMiddle = (i: number) => i % 3 === 1 && styles.middle;
/** The middle, which each line leads to. */
const CORE = [50, 48] as const;

/** Mentors around the community they share. The pin says the country, as on the map on Home. */
export function Community({ mentors }: { mentors: readonly Mentor[] }) {
  const people = toTravellers(mentors).slice(0, PLACES.length);
  return (
    <div className={styles.community}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.lines}>
        {people.map(({ handle }, i) => (
          <line
            key={handle}
            className={cx(inTheMiddle(i))}
            x1={PLACES[i]![0]}
            y1={PLACES[i]![1]}
            x2={CORE[0]}
            y2={CORE[1]}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span className={cx('motion-loop', styles.core)}>
        <Icon name="diversity_3" size={18} className={styles.mark} />
        Mentor community
      </span>
      {people.map(({ handle, photo, initials, country }, i) => {
        const [left, top] = PLACES[i]!;
        return (
          <span
            key={handle}
            className={cx(styles.place, inTheMiddle(i))}
            style={{ '--left': `${left}%`, '--top': `${top}%` } as CSSProperties}
          >
            <span
              className={cx('motion-loop motion-float', styles.person)}
              style={motionDelay(-0.9 * i)}
            >
              <Avatar src={photo} initials={initials} alt="" size={52} className={styles.face} />
              <span className={styles.country}>{country}</span>
            </span>
          </span>
        );
      })}
    </div>
  );
}

const Line = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <p className={styles.line}>
    {icon}
    <span className={styles.said}>{children}</span>
  </p>
);

/** What comes back to a mentor: something a mentee wrote, then something it adds up to. */
export function ImpactFeed({ reviews }: { reviews: readonly Review[] }) {
  const short = reviews.toSorted((a, b) => a.quote.length - b.quote.length);
  const lines = COUNTED.flatMap(({ icon, says }, i) => {
    const review = short[i];
    const instead = COUNTED_TOO[i]!;
    return [
      review ? (
        <Line icon={<Icon name="format_quote" size={18} className={styles.blue} />}>
          “{review.quote}”
        </Line>
      ) : (
        <Line icon={<Icon name={instead.icon} size={18} className={styles.blue} />}>
          {instead.says}
        </Line>
      ),
      <Line key={says} icon={<Icon name={icon} size={18} className={styles.green} />}>
        {says}
      </Line>,
    ];
  });
  return (
    <div className={styles.window}>
      <div className={cx('motion-loop motion-step', styles.feed)}>
        {/* The first ones again, so it goes round without a jump. */}
        {[...lines, ...lines.slice(0, 3)].map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
}
