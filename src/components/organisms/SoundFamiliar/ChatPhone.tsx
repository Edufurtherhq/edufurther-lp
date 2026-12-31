import type { CSSProperties } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ChatRow } from '@/components/molecules/ChatRow/ChatRow';
import { CHATS } from '@/content/mentors';
import { turn } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './SoundFamiliar.module.css';

/** What has come in so far, from whoever has written by now. */
const UNREAD = {
  '--unread': CHATS.map(({ unread }, i) => `clamp(0, var(--told) - ${i}, 1) * ${unread}`).join(
    ' + ',
  ),
} as CSSProperties;

/** A phone filling up with questions through one day. A picture: the words beside it say it. */
export function ChatPhone() {
  return (
    <Looping label="Messages" className={styles.scene}>
      <div aria-hidden="true" className={cx('motion-loop', styles.phone)}>
        <div className={cx('motion-loop', styles.screen)}>
          <div className={styles.status}>
            <span>{CHATS.at(-1)!.at}</span>
            <i className={styles.notch} />
            <span className={styles.signs}>
              <Icon name="signal_cellular_alt" size={14} />
              <Icon name="battery_5_bar" size={14} />
            </span>
          </div>
          <div className={styles.head}>
            <b className={styles.title}>Chats</b>
            <span className={styles.unread}>
              Unread <span className={styles.count} style={UNREAD} />
            </span>
          </div>
          <div className={styles.list}>
            {CHATS.map(({ from, at, says, unread }, i) => (
              <div key={from} className={cx('takes-turn', styles.chat)} style={turn(i)}>
                <ChatRow
                  initials={from.startsWith('+') ? '?' : from[0]!}
                  size={42}
                  name={from}
                  at={at}
                  says={says}
                  unread={unread}
                  className={styles.row}
                />
              </div>
            ))}
            <div
              className={cx('takes-turn', styles.chat, styles.typing)}
              style={turn(CHATS.length)}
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
