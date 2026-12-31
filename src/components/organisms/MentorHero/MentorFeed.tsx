import type { ReactNode } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Star } from '@/components/atoms/Star/Star';
import { Rating } from '@/components/molecules/Rating/Rating';
import { FEED, FEED_REVIEW } from '@/content/mentors';
import type { Mentor, Review } from '@/lib/backend';
import { formatNumber, plural } from '@/lib/format';
import { isFreeSoon, studyAt } from '@/lib/mentors';
import { cx } from '@/lib/utils/cx';
import styles from './MentorFeed.module.css';

type MentorFeedProps = {
  /** Whose activity it is. Without one the feed has no name or numbers around it. */
  mentor: Mentor | null;
  /** One of theirs. Without it, a new booking takes its place. */
  review: Review | null | undefined;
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

/** What reaches a mentor, one thing after another. It only moves inside a Looping. */
export function MentorFeed({ mentor, review }: MentorFeedProps) {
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
        {mentor && (
          <div className={styles.top}>
            <Avatar
              src={mentor.photo}
              initials={mentor.initials}
              alt=""
              size={48}
              className={styles.face}
            />
            <div className={styles.who}>
              <p className={styles.name}>{mentor.name}</p>
              <p className={styles.study}>{studyAt(mentor)}</p>
            </div>
            {isFreeSoon(mentor) && <Chip tone="live">Available</Chip>}
          </div>
        )}
        {/* A scene, not real bookings. */}
        <div aria-hidden="true" className={styles.window}>
          <div className={cx('motion-loop motion-step', styles.list)}>
            {news}
            {/* The first ones again, so it goes round without a jump. */}
            <div className={styles.again}>{news.slice(0, 3)}</div>
          </div>
        </div>
        {mentor && (
          <ul className={styles.numbers}>
            <li>
              <b>{formatNumber(mentor.sessions)}</b> {plural(mentor.sessions, 'session')}
            </li>
            <li>
              <b>{formatNumber(mentor.reviews)}</b> {plural(mentor.reviews, 'review')}
            </li>
            {mentor.rating !== null && (
              <li>
                <b>
                  <Rating value={mentor.rating} />
                </b>{' '}
                rating
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
