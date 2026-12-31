import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Icon } from '@/components/atoms/Icon/Icon';
import { SpeechBubble } from '@/components/atoms/SpeechBubble/SpeechBubble';
import { TickBox } from '@/components/atoms/TickBox/TickBox';
import { AppWindow } from '@/components/molecules/AppWindow/AppWindow';
import { AvatarStack } from '@/components/molecules/AvatarStack/AvatarStack';
import { PersonRow } from '@/components/molecules/PersonRow/PersonRow';
import {
  INFO_SESSION,
  LISTED,
  OPPORTUNITY,
  REQUIREMENTS,
  STUDENT_MENTOR,
  STUDENTS,
} from '@/content/partners';
import { SCHOLARSHIP_FINDER } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import styles from './scenes.module.css';

/* Pictures. The first is the Scholarship Finder's own result. The others are what a partner
   would bring, not screens of the app: it has no events and no checklist. */

export const ListedScene = () => (
  <AppWindow address={new URL(SCHOLARSHIP_FINDER).host} className={styles.window}>
    <div className={styles.results}>
      <b>{LISTED.title}</b>
      <div className={cx(styles.result, styles.yours)}>
        <Chip tone="green">{LISTED.status}</Chip>
        <span className={styles.stack}>
          <b className={styles.name}>{OPPORTUNITY.name}</b>
          <span>{LISTED.by}</span>
        </span>
        <span className={styles.facts}>
          {LISTED.facts.map(([label, value]) => (
            <span key={label} className={styles.stack}>
              <span>{label}</span>
              <b>{value}</b>
            </span>
          ))}
        </span>
        <span className={styles.more}>
          {LISTED.more}
          <Icon name="arrow_forward" size={16} />
        </span>
      </div>
      <div className={styles.result}>
        <i className={styles.line} />
        <i className={styles.line} />
      </div>
    </div>
  </AppWindow>
);

/** Some of the students from the opening, and more. */
const GUESTS = [...STUDENTS.slice(0, 3).map(({ initials }) => initials), '+'].map((initials) => ({
  id: initials,
  initials,
}));

export const InfoSessionScene = () => (
  <div className={styles.card}>
    <span className={styles.ends}>
      <Chip tone="mint-on-navy">{INFO_SESSION.label}</Chip>
      <span className={styles.where}>
        <Icon name="videocam" size={18} />
        {INFO_SESSION.where}
      </span>
    </span>
    <span className={styles.event}>
      <span className={styles.date}>
        <b>{INFO_SESSION.day}</b>
        {INFO_SESSION.month}
      </span>
      <span className={styles.stack}>
        <b className={styles.name}>{INFO_SESSION.title}</b>
        <span>{INFO_SESSION.by}</span>
      </span>
    </span>
    <span className={styles.guests}>
      <AvatarStack people={GUESTS} size={30} />
      {INFO_SESSION.who}
    </span>
  </div>
);

export const RequirementsScene = () => (
  <div className={styles.pair}>
    <div className={styles.card}>
      <span className={styles.stack}>
        <b className={styles.name}>{OPPORTUNITY.name}</b>
        <span>{REQUIREMENTS.label}</span>
      </span>
      {REQUIREMENTS.items.map(({ name, done }) => (
        <span key={name} className={styles.item}>
          <TickBox className={done ? undefined : styles.open} />
          {name}
        </span>
      ))}
    </div>
    <span className={styles.reply}>
      <Avatar initials={STUDENT_MENTOR.initials} alt="" size={36} tone="blue" />
      <SpeechBubble className={styles.bubble}>{REQUIREMENTS.mentor}</SpeechBubble>
    </span>
  </div>
);

export const StudentMentorScene = () => (
  <div className={cx(styles.card, styles.mentor)}>
    <PersonRow
      photo={null}
      initials={STUDENT_MENTOR.initials}
      name={STUDENT_MENTOR.name}
      study={STUDENT_MENTOR.study}
      size={52}
      tone="blue"
    />
    <span className="chip-row">
      {STUDENT_MENTOR.topics.map((topic) => (
        <Chip key={topic} tone="blue">
          {topic}
        </Chip>
      ))}
    </span>
    <SpeechBubble className={styles.bubble}>“{STUDENT_MENTOR.says}”</SpeechBubble>
    <span className={styles.go}>{STUDENT_MENTOR.action}</span>
  </div>
);
