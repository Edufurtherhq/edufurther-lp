import type { CSSProperties } from 'react';
import { Chip } from '@/components/atoms/Chip/Chip';
import { FacePin } from '@/components/molecules/FacePin/FacePin';
import { PersonRow } from '@/components/molecules/PersonRow/PersonRow';
import { Rating } from '@/components/molecules/Rating/Rating';
import { Toast } from '@/components/molecules/Toast/Toast';
import { Turns } from '@/components/molecules/Turns/Turns';
import { MILESTONES, MORE_MILESTONES } from '@/content/mentors';
import type { Mentor, Review } from '@/lib/backend';
import { formatNumber, plural } from '@/lib/format';
import { shortestFirst, studyAt, toTravellers } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './scenes.module.css';

/* Pictures of what a mentor gets. They only move inside a Looping. */

/** The four to show in turn, by how many there are, so the same one never comes twice running. */
const TURNS: Record<number, readonly number[]> = { 2: [0, 1, 0, 1], 3: [0, 1, 2, 1] };

/** The start of a mentor's public profile, with what mentees wrote on it. */
export function ProfileCard({ mentor, reviews }: { mentor: Mentor; reviews: readonly Review[] }) {
  const turns = reviews.length > 1 ? (TURNS[reviews.length] ?? [0, 1, 2, 3]) : null;
  const quote = ({ id, quote: words }: Review) => (
    <p key={id} className={styles.quote}>
      <span>“{words}”</span>
    </p>
  );
  return (
    <div className={styles.profile}>
      <PersonRow
        photo={mentor.photo}
        initials={mentor.initials}
        name={mentor.name}
        study={studyAt(mentor)}
        size={52}
      >
        <span className={styles.rated}>
          <Rating value={mentor.rating} />
          {mentor.reviews > 0 && (
            <span className={styles.count}>
              {formatNumber(mentor.reviews)} {plural(mentor.reviews, 'review')}
            </span>
          )}
        </span>
      </PersonRow>
      {turns ? (
        <Turns items={turns.map((i) => quote(reviews[i]!))} className={styles.quotes} />
      ) : (
        <div className={styles.quotes}>{quote(reviews[0]!)}</div>
      )}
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
      <span className={cx('motion-loop motion-glow', styles.core)}>
        <Chip tone="dark" size="lg" icon="diversity_3">
          Mentor community
        </Chip>
      </span>
      {people.map(({ handle, photo, initials, country }, i) => {
        const [left, top] = PLACES[i]!;
        return (
          <span
            key={handle}
            className={cx('motion-loop motion-float', styles.place, inTheMiddle(i))}
            style={
              {
                ...motionDelay(-0.9 * i),
                '--left': `${left}%`,
                '--top': `${top}%`,
              } as CSSProperties
            }
          >
            <FacePin
              photo={photo}
              initials={initials}
              size={52}
              labelSize="sm"
              labelClassName={styles.country}
            >
              {country}
            </FacePin>
          </span>
        );
      })}
    </div>
  );
}

/** What comes back to a mentor: something a mentee wrote, then what comes of it. */
export function ImpactFeed({ reviews }: { reviews: readonly Review[] }) {
  const short = shortestFirst(reviews);
  const lines = MILESTONES.flatMap(({ icon, says }, i) => {
    const review = short[i];
    const instead = MORE_MILESTONES[i]!;
    return [
      <Toast key="said" size="row" icon={review ? 'format_quote' : instead.icon}>
        {review ? `“${review.quote}”` : instead.says}
      </Toast>,
      <Toast key="so" size="row" icon={icon} className={styles.milestone}>
        {says}
      </Toast>,
    ];
  });
  return <Turns items={lines} inView={3} className={styles.window} />;
}
