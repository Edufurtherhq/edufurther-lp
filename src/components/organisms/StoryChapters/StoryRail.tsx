'use client';

import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { useCurrentArticle } from '@/lib/motion/useCurrentArticle';
import styles from './StoryRail.module.css';

type StoryRailProps = { chapters: readonly { id: string; number: string; name: string }[] };

/** The chapters, always in reach while the story is read. Its links work without a script. */
export function StoryRail({ chapters }: StoryRailProps) {
  const current = useCurrentArticle(chapters.map((chapter) => chapter.id));
  return (
    <nav aria-label="Story chapters" className={styles.rail}>
      <ul className={styles.list}>
        {chapters.map(({ id, number, name }) => (
          <li key={id}>
            {/* Named in full: a phone shows the number alone. */}
            <a
              href={`#${id}`}
              className={styles.link}
              aria-label={`${number} ${name}`}
              aria-current={current === id ? 'location' : undefined}
            >
              <b className={styles.number}>{number}</b> <span className={styles.name}>{name}</span>
            </a>
          </li>
        ))}
      </ul>
      <ProgressTrack tone="dark" className={styles.track} bar={{ className: 'motion-reading' }} />
    </nav>
  );
}
