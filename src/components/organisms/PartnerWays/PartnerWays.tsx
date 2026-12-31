import { Button } from '@/components/atoms/Button/Button';
import { Chip } from '@/components/atoms/Chip/Chip';
import { SmartLink } from '@/components/atoms/SmartLink/SmartLink';
import { ColorCard } from '@/components/molecules/ColorCard/ColorCard';
import { ANOTHER_WAY, WAYS } from '@/content/partners';
import { cta } from '@/lib/analytics/ctaClicks';
import { partnerForm } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './PartnerWays.module.css';

/** What a partnership can be. Each card leads to the form. */
export function PartnerWays() {
  return (
    <Section
      follows
      wideTitle
      eyebrow="Ways to partner"
      title={['Three ways to', { text: 'work together.', tone: 'action' }]}
    >
      <ul className={cx('cols-3', styles.grid)}>
        {WAYS.map(({ tone, icon, title, body, tags }) => (
          <ColorCard
            key={title}
            tone={tone}
            icon={icon}
            tile={64}
            title={
              <SmartLink
                href={partnerForm()}
                className={cx('card-link', styles.link)}
                {...cta(`way_${icon}`, 'page')}
              >
                {title}
              </SmartLink>
            }
            body={body}
            className={styles.card}
          >
            <ul className={cx('chip-row', styles.tags)}>
              {tags.map((tag) => (
                <li key={tag}>
                  <Chip tone="outline">{tag}</Chip>
                </li>
              ))}
            </ul>
          </ColorCard>
        ))}
        <ColorCard
          tone="outline"
          icon="lightbulb"
          tile={64}
          title={ANOTHER_WAY.title}
          body={ANOTHER_WAY.body}
          className={cx(styles.card, styles.wide)}
        >
          <Button
            variant="dark"
            size="pill"
            arrow={false}
            icon="arrow_forward"
            href={partnerForm()}
            className={cx('card-link', styles.go)}
            {...cta('way_other', 'page')}
          >
            {ANOTHER_WAY.action}
          </Button>
        </ColorCard>
      </ul>
    </Section>
  );
}
