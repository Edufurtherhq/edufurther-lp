import { Icon } from '@/components/atoms/Icon/Icon';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { SmartLink } from '@/components/atoms/SmartLink/SmartLink';
import { ANOTHER_WAY, WAYS } from '@/content/partners';
import { cta } from '@/lib/analytics/ctaClicks';
import { partnerForm } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './PartnerWays.module.css';

/** What a partnership can be. Each card leads to the form. */
export function PartnerWays() {
  return (
    <div className={styles.section}>
      <Section
        eyebrow="Ways to partner"
        title={['Three ways to', { text: 'work together.', tone: 'action' }]}
      >
        <ul className={cx('cols-3', styles.grid)}>
          {WAYS.map(({ tone, icon, title, body, tags }) => (
            <li key={title} className={cx(styles.card, styles[tone])}>
              <IconTile name={icon} size={64} iconSize={30} className={styles.icon} />
              <div className={styles.words}>
                <h3 className={styles.title}>
                  <SmartLink
                    href={partnerForm()}
                    className={cx('card-link', styles.link)}
                    {...cta(`way_${icon}`, 'page')}
                  >
                    {title}
                  </SmartLink>
                </h3>
                <p className={styles.body}>{body}</p>
              </div>
              <ul className={styles.tags}>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
          <li className={cx(styles.card, styles.wide)}>
            <IconTile name="lightbulb" size={64} iconSize={30} className={styles.icon} />
            <div className={styles.words}>
              <h3 className={styles.title}>{ANOTHER_WAY.title}</h3>
              <p className={styles.body}>{ANOTHER_WAY.body}</p>
            </div>
            <SmartLink
              href={partnerForm()}
              className={cx('card-link', styles.link, styles.go)}
              {...cta('way_other', 'page')}
            >
              {ANOTHER_WAY.action}
              <Icon name="arrow_forward" size={20} />
            </SmartLink>
          </li>
        </ul>
      </Section>
    </div>
  );
}
