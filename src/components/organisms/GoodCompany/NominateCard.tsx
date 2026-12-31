import { Icon } from '@/components/atoms/Icon/Icon';
import { Looping } from '@/components/atoms/Looping/Looping';
import { AvatarStack } from '@/components/molecules/AvatarStack/AvatarStack';
import { CopyButton } from '@/components/molecules/CopyButton/CopyButton';
import { NOMINATE, NOMINATION } from '@/content/requests';
import type { Mentor } from '@/lib/backend';
import { toFaces } from '@/lib/mentors';
import { cx } from '@/lib/utils/cx';
import { RequestButton } from '../SiteRequestForm/RequestButton';
import styles from './NominateCard.module.css';

type NominateCardProps = {
  mentors: readonly Mentor[];
  /** The address to pass on. */
  invite: string;
};

/** Asks for the next mentor: name someone, or send them the link. */
export function NominateCard({ mentors, invite }: NominateCardProps) {
  return (
    <Looping label="Next mentor" className={styles.card} buttonBelow>
      <div className={styles.ask}>
        <div className={styles.next}>
          <AvatarStack size={52} fewOnPhones people={toFaces(mentors)} />
          <span aria-hidden="true" className={cx('motion-loop motion-glow', styles.slot)}>
            <Icon name="add" size={24} />
          </span>
          <b className={styles.friend}>{NOMINATE.next}</b>
        </div>
        <h3 className={styles.title}>{NOMINATE.title}</h3>
        <p className={styles.body}>{NOMINATE.body}</p>
      </div>
      <div className={styles.ways}>
        <div className={styles.way}>
          <p className={styles.label}>{NOMINATE.action}</p>
          <div className={styles.action}>
            <RequestButton form={NOMINATION} size="pill" icon="person_add" iconPosition="leading">
              {NOMINATE.action}
            </RequestButton>
            <span className={styles.effort}>{NOMINATE.effort}</span>
          </div>
        </div>
        <div className={styles.way}>
          <p className={styles.label}>{NOMINATE.invite}</p>
          <div className={styles.link}>
            <Icon name="link" size={18} className={styles.chain} />
            <span className={styles.address}>{new URL(invite).host}</span>
            <CopyButton value={invite} what="website link" />
          </div>
          <p className={styles.note}>{NOMINATE.inviteNote}</p>
        </div>
      </div>
    </Looping>
  );
}
