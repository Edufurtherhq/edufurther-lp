import { Chip } from '@/components/atoms/Chip/Chip';
import { LiveDot } from '@/components/atoms/LiveDot/LiveDot';
import { Looping } from '@/components/atoms/Looping/Looping';
import { PersonRow } from '@/components/molecules/PersonRow/PersonRow';
import { OPPORTUNITY, STUDENTS } from '@/content/partners';
import { motionDelay, turn } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './StudentBoard.module.css';

/** From the middle of the board to each student. */
const LINES = [
  [25, 14],
  [75, 14],
  [25, 86],
  [75, 86],
] as const;

/** One opportunity, and the students it reaches. A picture. */
export function StudentBoard() {
  return (
    <Looping label="Student board" className={styles.board}>
      <div aria-hidden="true" className={styles.scene}>
        <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none">
          {LINES.map(([x, y]) => (
            <line
              key={`${x}-${y}`}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              className="motion-loop motion-flow"
            />
          ))}
        </svg>
        {STUDENTS.map(({ initials, who, study, stage }, i) => (
          <div
            key={initials}
            className={cx('motion-loop motion-float', styles.student)}
            style={{ ...motionDelay(-1.5 * i), ...turn(i) }}
          >
            <PersonRow
              photo={null}
              initials={initials}
              name={who}
              study={study}
              size={36}
              className={styles.person}
            />
            <div className={styles.row}>
              <Chip tone="quiet">{stage}</Chip>
              <span className={cx('motion-loop', styles.supported)}>
                <Chip tone="bright" icon="check">
                  Supported
                </Chip>
              </span>
            </div>
          </div>
        ))}
        <div className={styles.offer}>
          <div className={styles.row}>
            <span className={cx('eyebrow', styles.label)}>{OPPORTUNITY.label}</span>
            <span className={styles.live}>
              <span className={styles.dot}>
                <LiveDot />
              </span>
              Open to students
            </span>
          </div>
          <b className={styles.name}>{OPPORTUNITY.name}</b>
          <div className="chip-row">
            {OPPORTUNITY.facts.map(({ icon, says }) => (
              <Chip key={says} tone="on-dark" icon={icon}>
                {says}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </Looping>
  );
}
