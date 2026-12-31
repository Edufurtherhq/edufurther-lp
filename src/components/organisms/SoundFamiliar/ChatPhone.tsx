import type { CSSProperties } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Looping } from '@/components/atoms/Looping/Looping';
import { CHATS } from '@/content/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './SoundFamiliar.module.css';

/** Seconds before the first message, and between them. The count beside "Chats" keeps the same time. */
const FIRST = 0.6;
const EVERY = 1.68;
const arrives = (i: number) => motionDelay(FIRST + EVERY * i);

/** A phone filling up with questions through one day. A picture: the words beside it say it. */
export function ChatPhone() {
  return (
    <Looping label="Messages" className={styles.scene}>
      <div aria-hidden="true" className={cx('motion-loop', styles.phone)}>
        <div className={styles.screen}>
          <div className={styles.status}>
            <span>23:58</span>
            <i className={styles.notch} />
            <span className={styles.signs}>
              <Icon name="signal_cellular_alt" size={14} />
              <Icon name="battery_5_bar" size={14} />
            </span>
          </div>
          <div className={styles.head}>
            <b className={styles.title}>Chats</b>
            <span className={styles.unread}>
              Unread <span className={cx('motion-loop', styles.count)} />
            </span>
          </div>
          <div className={styles.list}>
            {CHATS.map(({ from, at, says, unread }, i) => (
              <div key={from} className={cx('motion-loop', styles.chat)} style={arrives(i)}>
                <Avatar
                  initials={from.startsWith('+') ? '?' : from[0]!}
                  alt=""
                  size={42}
                  className={styles.face}
                />
                <span className={styles.words}>
                  <span className={styles.top}>
                    <b className={styles.from}>{from}</b>
                    <b className={styles.at}>{at}</b>
                  </span>
                  <span className={styles.says}>{says}</span>
                </span>
                <span className={styles.new}>{unread}</span>
              </div>
            ))}
            <div
              className={cx('motion-loop', styles.chat, styles.typing)}
              style={arrives(CHATS.length)}
            >
              <span className={styles.dots}>
                {[0, 1, 2].map((i) => (
                  <i key={i} className="motion-loop" style={{ '--dot': i } as CSSProperties} />
                ))}
              </span>
              Someone else is typing…
            </div>
          </div>
        </div>
      </div>
    </Looping>
  );
}
