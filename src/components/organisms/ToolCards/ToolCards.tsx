import { Chip } from '@/components/atoms/Chip/Chip';
import { Icon } from '@/components/atoms/Icon/Icon';
import { SmartLink } from '@/components/atoms/SmartLink/SmartLink';
import { COMING_SOON, TOOLS, TRY_IT, type Tool } from '@/content/tools';
import { freeTool } from '@/lib/analytics/ctaClicks';
import { cx } from '@/lib/utils/cx';
import { Section, type SectionProps } from '../Section/Section';
import styles from './ToolCards.module.css';

const SOON = { blue: 'soon-on-blue', navy: 'soon-on-dark', mint: 'soon' } as const;

function ToolCard({ name, body, icon, tone, href, go = TRY_IT }: Tool) {
  const words = (
    <>
      <div className={styles.top}>
        <Icon name={icon} size={40} />
        {!href && <Chip tone={SOON[tone]}>{COMING_SOON}</Chip>}
      </div>
      <div className={styles.words}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.body}>{body}</p>
        {href && (
          <p className={styles.go}>
            {go} <Icon name="arrow_forward" size={20} />
          </p>
        )}
      </div>
    </>
  );
  const look = cx(styles.card, styles[tone]);
  return href ? (
    <SmartLink href={href} className={look} {...freeTool(name)}>
      {words}
    </SmartLink>
  ) : (
    <div className={look}>{words}</div>
  );
}

/** Our free tools, for someone not ready to book. */
export function ToolCards({
  tools = TOOLS,
  go,
  ...words
}: {
  tools?: readonly Tool[];
  lead: string;
  /** What every live one's link says here, in place of its own. */
  go?: string;
} & Pick<SectionProps, 'leadWidth'>) {
  return (
    <Section size="sm" eyebrow="Free resources" title="Not ready to book? Start here." {...words}>
      <ul className="cols-3">
        {tools.map((tool) => (
          <li key={tool.name}>
            <ToolCard {...tool} go={go ?? tool.go} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
