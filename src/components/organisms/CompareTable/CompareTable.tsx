import { Button } from '@/components/atoms/Button/Button';
import { Chip } from '@/components/atoms/Chip/Chip';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Logo } from '@/components/atoms/Logo/Logo';
import { Radio } from '@/components/atoms/Radio/Radio';
import { AvatarStack } from '@/components/molecules/AvatarStack/AvatarStack';
import { FIND_YOUR_MENTOR } from '@/content/home';
import { COMPARED, COMPARED_WITH } from '@/content/mentees';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import { explore } from '@/lib/links';
import { toFaces } from '@/lib/mentors';
import { turn } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './CompareTable.module.css';

const COMPARISON = `${COMPARED_WITH.map(({ name }) => name).join(', ')} and EduFurther compared`;

const Other = ({ from, children }: { from: string; children: string }) => (
  <td role="cell" data-with={from} className={cx('motion-arrive', styles.cell, styles.other)}>
    <span className={styles.line}>
      <IconTile name="remove" size={24} iconSize={16} round />
      {children}
    </span>
  </td>
);

/**
 * Why us, next to where students look now. A phone has room for one of them beside us, so there
 * the reader picks which; the styles do the rest, so it works before any script does. The roles
 * are spelled out because a browser drops them from a table that is not laid out as one.
 */
export function CompareTable({ mentors }: { mentors: readonly Mentor[] }) {
  return (
    <div className={styles.compare}>
      <Section
        eyebrow="Why EduFurther"
        title={[
          'Information is everywhere.',
          { text: 'The right guidance isn’t.', tone: 'action' },
        ]}
        leadAt="column"
        lead="You can find thousands of answers online. But when you’re applying to grad school abroad, you need more than answers. You need someone who understands the process."
      >
        <div className={styles.all}>
          <fieldset className={styles.pick}>
            <legend>Compare EduFurther with</legend>
            <div className={styles.choices}>
              {COMPARED_WITH.map(({ key, short, icon }, i) => (
                <Radio
                  pill
                  key={key}
                  name="compare-with"
                  value={key}
                  defaultChecked={i === 0}
                  className={styles.choice}
                >
                  <Icon name={icon} size={18} />
                  {short}
                </Radio>
              ))}
            </div>
          </fieldset>
          <div className={styles.frame}>
            <table role="table" className={styles.table}>
              <caption className="sr-only">{COMPARISON}</caption>
              <thead role="rowgroup" className={styles.head}>
                <tr role="row">
                  <th role="columnheader" scope="col" className={styles.first}>
                    <span className="sr-only">Situation</span>
                  </th>
                  {COMPARED_WITH.map(({ key, name, short, icon }) => (
                    <th key={key} role="columnheader" scope="col" data-with={key}>
                      <Chip tone="quiet" size="lg" icon={icon}>
                        <span className={styles.name}>{name}</span>
                        <span className={styles.short}>{short}</span>
                      </Chip>
                    </th>
                  ))}
                  <th role="columnheader" scope="col" className={styles.last}>
                    <Chip tone="on-dark" size="lg">
                      <Logo mark tone="inverse" height={16} alt="" />
                      EduFurther
                    </Chip>
                  </th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {COMPARED.map(({ icon, when, us, ...answers }, i) => (
                  <tr key={when} role="row" className={styles.row} style={turn(i)}>
                    <th
                      role="rowheader"
                      scope="row"
                      className={cx('motion-arrive', styles.cell, styles.when)}
                    >
                      <span className={styles.line}>
                        <IconTile name={icon} size={34} iconSize={18} />
                        <span>{when}</span>
                      </span>
                    </th>
                    {COMPARED_WITH.map(({ key }) => (
                      <Other key={key} from={key}>
                        {answers[key]}
                      </Other>
                    ))}
                    <td role="cell" className={cx('motion-arrive', styles.cell, styles.us)}>
                      <span className={styles.line}>
                        <IconTile
                          name="check"
                          size={26}
                          iconSize={16}
                          round
                          className={styles.tick}
                        />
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
              {FIND_YOUR_MENTOR}
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
