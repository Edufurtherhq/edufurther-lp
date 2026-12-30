import { Button } from '@/components/atoms/Button/Button';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Logo } from '@/components/atoms/Logo/Logo';
import { AvatarStack } from '@/components/molecules/AvatarStack/AvatarStack';
import { COMPARED } from '@/content/mentees';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import { explore } from '@/lib/links';
import { toFaces } from '@/lib/mentors';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './CompareTable.module.css';

const Other = ({ from, children }: { from: string; children: string }) => (
  <td role="cell" className={cx('motion-arrive', styles.cell, styles.other)}>
    <span className={styles.line}>
      {/* On phones each row is a card, with no column heads over it. */}
      <b className={styles.from} aria-hidden="true">
        {from}
      </b>
      <Icon name="remove" size={16} className={styles.dash} />
      {children}
    </span>
  </td>
);

/**
 * Why us, next to where students look now. On phones each row becomes a card: the roles are
 * spelled out because a browser drops them from a table that is not laid out as one.
 */
export function CompareTable({ mentors }: { mentors: readonly Mentor[] }) {
  return (
    <Section
      eyebrow="Why EduFurther"
      title={['Information is everywhere.', { text: 'The right guidance isn’t.', tone: 'action' }]}
      leadAt="column"
      lead="You can find thousands of answers online. But when you’re applying to grad school abroad, you need more than answers. You need someone who understands the process."
    >
      <div className={styles.all}>
        <div className={styles.frame}>
          <table role="table" className={styles.table}>
            <caption className="sr-only">
              Google, WhatsApp or Telegram groups, and EduFurther compared
            </caption>
            <thead role="rowgroup" className={styles.head}>
              <tr role="row">
                <th role="columnheader" scope="col" className={styles.first}>
                  <span className="sr-only">Situation</span>
                </th>
                <th role="columnheader" scope="col">
                  <Chip tone="quiet" size="lg" icon="search">
                    Google
                  </Chip>
                </th>
                <th role="columnheader" scope="col">
                  <Chip tone="quiet" size="lg" icon="groups">
                    WhatsApp / Telegram
                  </Chip>
                </th>
                <th role="columnheader" scope="col" className={styles.last}>
                  <Chip tone="dark" size="lg">
                    <Logo mark tone="inverse" height={16} alt="" />
                    EduFurther
                  </Chip>
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {COMPARED.map(({ icon, when, google, groups, us }) => (
                <tr key={when} role="row" className={styles.row}>
                  <th
                    role="rowheader"
                    scope="row"
                    className={cx('motion-arrive', styles.cell, styles.when)}
                  >
                    <span className={styles.line}>
                      <Icon name={icon} size={18} className={styles.sign} />
                      {when}
                    </span>
                  </th>
                  <Other from="Google">{google}</Other>
                  <Other from="Groups">{groups}</Other>
                  <td role="cell" className={cx('motion-arrive', styles.cell, styles.us)}>
                    <span className={styles.line}>
                      <Icon name="check" size={16} className={styles.tick} />
                      {us}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.way}>
          <div className={styles.people}>
            {mentors.length > 0 && <AvatarStack people={toFaces(mentors)} max={3} size={42} />}
            <p>
              <b className={styles.say}>Skip the guesswork. Talk to someone who’s been there.</b>
              <span className={styles.free}>Your first session is free.</span>
            </p>
          </div>
          <Button href={explore()} {...cta('compare_find_mentor', 'explore')}>
            Find your mentor
          </Button>
        </div>
      </div>
    </Section>
  );
}
