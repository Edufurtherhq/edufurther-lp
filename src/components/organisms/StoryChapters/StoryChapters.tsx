import type { ReactNode } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { InView } from '@/components/atoms/InView/InView';
import { STORY, WAY_IN } from '@/content/home';
import { cta } from '@/lib/analytics/ctaClicks';
import { pagePath } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import { CallScene, CircleScene, NoiseScene, PlanScene, QuestionScene } from './scenes';
import { StoryRail } from './StoryRail';
import styles from './StoryChapters.module.css';

const SCENES: Record<(typeof STORY)[number]['id'], ReactNode> = {
  question: <QuestionScene />,
  noise: <NoiseScene />,
  conversation: <CallScene />,
  plan: <PlanScene />,
  'full-circle': <CircleScene />,
};
const chapters = STORY.map((chapter, i) => ({ ...chapter, number: `0${i + 1}` }));

/** One student's story in five chapters, each with a drawn scene that plays once when seen. */
export function StoryChapters() {
  return (
    <div className={styles.story}>
      <StoryRail chapters={chapters.map(({ id, number, name }) => ({ id, number, name }))} />
      <div className={styles.list}>
        {chapters.map(({ id, number, name, title, body }) => (
          <article key={id} aria-labelledby={id} className={styles.chapter}>
            <InView once className={styles.words}>
              <div className={cx('motion-rise', styles.copy)}>
                <p className={cx('eyebrow', styles.eyebrow)}>
                  {number} · {name}
                </p>
                {/* The rail's links land here, so a keyboard carries on from the chapter. */}
                <h3 id={id} tabIndex={-1} className={styles.title}>
                  {title}
                </h3>
                <p className={styles.body}>{body}</p>
                {id === 'full-circle' && (
                  <div className={styles.actions}>
                    <Button
                      variant="primary-on-dark"
                      href={pagePath('mentor')}
                      {...cta('story_become_mentor', 'page')}
                    >
                      {WAY_IN.mentor}
                    </Button>
                    <Button
                      variant="text-on-dark"
                      icon="arrow_forward"
                      href={pagePath('mentee')}
                      {...cta('story_find_mentor', 'page')}
                    >
                      {WAY_IN.mentee}
                    </Button>
                  </div>
                )}
              </div>
            </InView>
            {/* Amaka and Tobi are made up, and the words tell the story without them. */}
            <div aria-hidden="true" className={styles.visual}>
              <InView once threshold={0.35}>
                {SCENES[id]}
              </InView>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
