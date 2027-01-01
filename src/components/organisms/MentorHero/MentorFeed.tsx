'use client';

import { useState, type ReactNode } from 'react';
import { Chip } from '@/components/atoms/Chip/Chip';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Star } from '@/components/atoms/Star/Star';
import { PersonRow } from '@/components/molecules/PersonRow/PersonRow';
import { Rating } from '@/components/molecules/Rating/Rating';
import { Turns } from '@/components/molecules/Turns/Turns';
import { FEED, FEED_REVIEW } from '@/content/mentors';
import type { Mentor, Review } from '@/lib/backend';
import { formatNumber, plural } from '@/lib/format';
import { onItself } from '@/lib/motion/onItself';
import { cx } from '@/lib/utils/cx';
import styles from './MentorFeed.module.css';

/** Someone who can be booked, and one of their reviews. */
type Person = Pick<
  Mentor,
  'handle' | 'name' | 'initials' | 'photo' | 'sessions' | 'reviews' | 'rating'
> & {
  study: string;
  /** Without it, a new booking takes its place. */
  review: Pick<Review, 'author' | 'quote'> | null;
};

type NewsProps = {
  icon?: IconName;
  tone: 'blue' | 'green' | 'gold' | 'navy';
  title: string;
  when?: string;
  /** Under the line. */
  under?: ReactNode;
  action?: string;
  children: ReactNode;
};

function News({ icon, tone, title, when, under, action, children }: NewsProps) {
  return (
    <div className={cx('motion-loop', styles.news)}>
      {icon ? (
        <IconTile name={icon} size={40} iconSize={22} className={styles[tone]} />
      ) : (
        <IconTile size={40} className={styles[tone]}>
          <Star size={20} />
        </IconTile>
      )}
      <div className={styles.what}>
        <p className={styles.title}>
          <span>{title}</span>
          {when && <span className={styles.when}>{when}</span>}
        </p>
        <p className={styles.line}>{children}</p>
        {under}
      </div>
      {action && <span className={styles.action}>{action}</span>}
    </div>
  );
}

type RollProps = {
  people: readonly Person[];
  current: number;
  /** Out of sight, between two of them. */
  onTurn?: () => void;
  className?: string;
  children: (person: Person) => ReactNode;
};

/** The same part of each of them in one place, so it keeps its size. Only one can be seen or read. */
function Roll({ people, current, onTurn, className, children }: RollProps) {
  return (
    <div className={cx(styles.roll, className)}>
      <div
        className={cx(
          'one-shown',
          styles.stack,
          people.length > 1 && cx('motion-loop', styles.rolls),
        )}
        onAnimationIteration={onTurn && onItself(onTurn)}
      >
        {people.map((person, i) => (
          <div key={person.handle} data-shown={i === current || undefined}>
            {children(person)}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * What reaches a mentor, one thing after another. The mentors take turns: a new one each time
 * the list has gone round, while the review is out of its window. It only moves inside a Looping.
 */
export function MentorFeed({ people }: { people: readonly Person[] }) {
  const [current, setCurrent] = useState(0);
  const review = people[current]?.review;
  const { request, soon, booked, message } = FEED;
  const note = (words: string) => <p className={styles.note}>{words}</p>;
  const news = [
    <News key="request" {...request} tone="blue" under={<Chip tone="blue">{request.topic}</Chip>}>
      <b>{request.who}</b> {request.says}
    </News>,
    <News key="soon" {...soon} tone="green" under={note(soon.note)}>
      <b>{soon.who}</b> {soon.says}
    </News>,
    review ? (
      <News key="review" tone="gold" title={FEED_REVIEW} under={note(review.author)}>
        “{review.quote}”
      </News>
    ) : (
      <News key="booked" {...booked} tone="gold" under={note(booked.note)}>
        <b>{booked.who}</b> {booked.says}
      </News>
    ),
    <News key="message" {...message} tone="navy" under={note(message.note)}>
      <b>{message.who}</b> {message.says}
    </News>,
  ];
  return (
    <div className={styles.frame}>
      <div className={styles.card}>
        {people.length > 0 && (
          <Roll
            people={people}
            current={current}
            onTurn={() => setCurrent((now) => (now + 1) % people.length)}
            className={styles.top}
          >
            {({ photo, initials, name, study }) => (
              <PersonRow
                photo={photo}
                initials={initials}
                name={name}
                study={study}
                size={48}
                faceClassName={styles.face}
              >
                <Chip tone="available">Available</Chip>
              </PersonRow>
            )}
          </Roll>
        )}
        {/* A scene, not real bookings. */}
        <div aria-hidden="true">
          <Turns items={news} inView={3} className={styles.window} />
        </div>
        {people.length > 0 && (
          <Roll people={people} current={current} className={styles.foot}>
            {({ sessions, reviews, rating }) => (
              <ul className={styles.numbers}>
                <li>
                  <b>{formatNumber(sessions)}</b> {plural(sessions, 'session')}
                </li>
                <li>
                  <b>{formatNumber(reviews)}</b> {plural(reviews, 'review')}
                </li>
                {rating !== null && (
                  <li>
                    <b>
                      <Rating value={rating} starAfter />
                    </b>{' '}
                    rating
                  </li>
                )}
              </ul>
            )}
          </Roll>
        )}
      </div>
    </div>
  );
}
