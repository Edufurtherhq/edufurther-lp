import { useId } from 'react';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Portrait } from '@/components/atoms/Portrait/Portrait';
import { RowArrows } from '@/components/molecules/RowArrows/RowArrows';
import { MENTOR_QUOTES } from '@/content/mentors';
import type { Mentor } from '@/lib/backend';
import type { QuotePhoto } from '@/lib/photo';
import { withProfile } from '@/lib/mentors';
import { cx } from '@/lib/utils/cx';
import styles from './GoodCompany.module.css';

/** For the arrows that move them. */
const QUOTES_ID = 'mentor-quotes';

type MentorQuotesProps = {
  listed: readonly Mentor[];
  /** For those who are not listed, by handle. */
  photos?: Readonly<Record<string, QuotePhoto>>;
};

/** Mentors in their own words, one at a time. They move only when asked to. */
export function MentorQuotes({ listed, photos = {} }: MentorQuotesProps) {
  const quoted = MENTOR_QUOTES.map(withProfile(listed)).map((who) => ({
    ...who,
    // Listed, their profile decides, also when they took their photo off it.
    face: who.listed ?? photos[who.handle],
  }));
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.quotes}>
      <div className={styles.head}>
        <h3 id={id} className={cx('eyebrow', styles.from)}>
          From our mentors
        </h3>
        <RowArrows rowId={QUOTES_ID} label="quotes" onPhones />
      </div>
      {/* Nothing in it takes focus, so it has to itself, for the arrow keys. */}
      <ul
        id={QUOTES_ID}
        className={cx('scroll-row', styles.slides)}
        aria-labelledby={id}
        tabIndex={0}
      >
        {quoted.map((who) => (
          <li key={who.handle}>
            <figure className={styles.quote}>
              <span className={styles.photo}>
                <Portrait
                  src={who.face?.photo ?? null}
                  initials={who.initials}
                  focus={who.face?.focus}
                  sizes="128px"
                  className={styles.portrait}
                />
                <IconTile
                  name="format_quote"
                  size={40}
                  iconSize={24}
                  tone="action"
                  className={styles.mark}
                />
              </span>
              <div className={styles.said}>
                <blockquote className={styles.words}>
                  <p>“{who.quote}”</p>
                </blockquote>
                <figcaption className={styles.who}>
                  <b>{who.name}</b> · {who.from}
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
