import type { CSSProperties, ReactNode } from 'react';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Icon } from '@/components/atoms/Icon/Icon';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { LiveDot } from '@/components/atoms/LiveDot/LiveDot';
import { Pointer } from '@/components/atoms/Pointer/Pointer';
import { SpeechBubble } from '@/components/atoms/SpeechBubble/SpeechBubble';
import { ChatRow } from '@/components/molecules/ChatRow/ChatRow';
import { DrawnSearch } from '@/components/molecules/DrawnSearch/DrawnSearch';
import { PersonRow } from '@/components/molecules/PersonRow/PersonRow';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import {
  CallScreen,
  HoursDay,
  type HoursDayProps,
  Screen,
  ScreenTitle,
  Switch,
} from '../StepDemo/parts';
import styles from './screens.module.css';

/* What a mentor works with, in the app's own words (checked 31 Dec 2026). Amina, Yusuf, Ngozi
   and Taofeeq are made up, and so are their numbers (PRD). */

const YUSUF = { initials: 'YK', name: 'Yusuf Kamara' };
const NGOZI = { initials: 'NI', name: 'Ngozi Ibe' };
const TAOFEEQ = { initials: 'TA', name: 'Taofeeq A.' };
const CV = 'Yusuf_Kamara_CV.pdf';
const CV_CHECK = 'Quick CV check';
const SOP_REVIEW = 'SOP draft review';

/** A part of a screen, which comes in at `at` seconds. */
const Part = ({
  at,
  className,
  children,
}: {
  at: number;
  className?: string;
  children: ReactNode;
}) => (
  <span
    className={cx('motion-loop motion-rise', styles.part, className)}
    style={motionDelay(0.15 + at)}
  >
    {children}
  </span>
);

const Heading = ({
  title,
  sub,
  children,
}: {
  title: string;
  sub: string;
  children?: ReactNode;
}) => (
  <Part at={0} className={styles.heading}>
    <span>
      <ScreenTitle>{title}</ScreenTitle>
      <span className={styles.quiet}>{sub}</span>
    </span>
    {children}
  </Part>
);

const DateTile = ({ over, day }: { over: string; day: number }) => (
  <span className={styles.date}>
    <span className={styles.over}>{over}</span>
    {day}
  </span>
);

const KPIS = [
  { label: 'Sessions completed', value: '24', trend: '+3 this month' },
  { label: 'Mentoring time', value: '1,560', unit: 'min', trend: '+240 this month' },
  { label: 'Mentees mentored', value: '18', trend: '+2 this month' },
  { label: 'Average rating', value: '4.9', unit: '/ 5' },
];
/** Out of 100: what was held, and what was canceled or missed. */
const MONTHS = [
  { name: 'Apr', held: 30 },
  { name: 'May', held: 30, lost: 30 },
  { name: 'Jun', held: 58 },
  { name: 'Jul', held: 58, lost: 30 },
  { name: 'Aug', held: 58 },
  { name: 'Sep', held: 72, lost: 24 },
];
const SHOW_UP = 94;

export const HomeScreen = () => (
  <Screen className={styles.page}>
    <Heading title="Welcome back, Amina" sub="Here’s how your mentoring is going." />
    <span className={styles.kpis}>
      {KPIS.map(({ label, value, unit, trend }, i) => (
        <Part key={label} at={0.08 * (i + 1)} className={styles.card}>
          <span className={styles.label}>{label}</span>
          <span>
            <b className={styles.value}>{value}</b>
            {unit && <span className={styles.quiet}> {unit}</span>}
          </span>
          {trend && (
            <span className={styles.trend}>
              <Icon name="trending_up" size={14} />
              {trend}
            </span>
          )}
        </Part>
      ))}
    </span>
    <Part at={0.4} className={cx(styles.card, styles.next)}>
      <DateTile over="Oct" day={4} />
      <span className={styles.grow}>
        <b>{SOP_REVIEW}</b>
        <span className={styles.quiet}>
          with {TAOFEEQ.name}
          <span className={styles.wide}> · Sun, 12:00 pm to 1:00 pm · In 8 days</span>
        </span>
      </span>
      <span className={cx('motion-loop motion-glow', styles.join)}>Join session</span>
    </Part>
    <span className={styles.charts}>
      <Part at={0.5} className={styles.card}>
        <span className={styles.split}>
          <b>Session performance</b>
          <span className={cx(styles.quiet, styles.wide)}>Last 6 months</span>
        </span>
        <span className={styles.bars}>
          {MONTHS.map(({ name, held, lost }, i) => (
            <span key={name} className={styles.month}>
              <span
                className={cx('motion-loop', styles.bar)}
                style={
                  {
                    ...motionDelay(0.7 + 0.08 * i),
                    '--held': held,
                    '--lost': lost ?? 0,
                  } as CSSProperties
                }
              />
              {name}
            </span>
          ))}
        </span>
      </Part>
      <Part at={0.6} className={cx(styles.card, styles.quality)}>
        <span className={styles.ring}>
          <svg viewBox="0 0 100 100" width="92" height="92">
            <circle cx="50" cy="50" r="44" pathLength="100" />
            <circle
              cx="50"
              cy="50"
              r="44"
              pathLength="100"
              strokeDasharray={`${SHOW_UP} 100`}
              className={cx('motion-loop', styles.done)}
            />
          </svg>
          <b>{SHOW_UP}%</b>
        </span>
        <b>Show-up rate</b>
        <span className={styles.wide}>
          <Chip tone="green" icon="local_fire_department">
            6 sessions in a row
          </Chip>
        </span>
      </Part>
    </span>
  </Screen>
);

const TABS = [{ name: 'Upcoming', count: 3 }, { name: 'Pending', count: 2 }, { name: 'History' }];
const SESSIONS = [
  { icon: 'description', name: CV_CHECK, minutes: 30 },
  { icon: 'edit_note', name: SOP_REVIEW, minutes: 60 },
  { icon: 'record_voice_over', name: 'Mock visa interview', minutes: 45 },
] as const satisfies readonly { icon: IconName; name: string; minutes: number }[];

/** A request comes in and is accepted. At rest it waits for an answer. */
export const BookingsScreen = () => (
  <Screen className={styles.page}>
    <Heading title="Bookings" sub="Times shown in Lagos (WAT)">
      <span className={styles.tabs}>
        {TABS.map(({ name, count }) => {
          const isOpen = name === 'Pending';
          return (
            <span key={name} className={cx(styles.tab, isOpen && styles.open)}>
              {name}
              {count && (
                <Chip tone={isOpen ? 'blue' : 'quiet'} size="sm">
                  {count}
                </Chip>
              )}
            </span>
          );
        })}
      </span>
    </Heading>
    <Part at={0.15} className={cx(styles.card, styles.request)}>
      <DateTile over="Mon" day={28} />
      <span className={cx(styles.grow, styles.asked)}>
        <b className={styles.what}>
          {CV_CHECK} session with {YUSUF.name}
        </b>
        <span className={styles.label}>
          9:00 am to 9:30 am<span className={styles.wide}> · 8:00 am for Yusuf in Freetown</span>
        </span>
        <Chip tone="white" icon="timer">
          Respond within 30h
        </Chip>
        <span className={styles.answer}>
          <span className={styles.quiet}>What do you want to cover?</span>
          Can you look at my CV for engineering master’s programs? 30 minutes is enough.
        </span>
        <span className={styles.reply}>
          <span className={cx('motion-loop', styles.accept)}>
            Accept
            <Pointer className={styles.pointer} />
          </span>
          <span className={styles.decline}>Decline</span>
        </span>
      </span>
      <span className={cx('motion-loop', styles.accepted)}>
        <IconTile name="check" size={40} iconSize={24} round className={styles.tick} />
        <b>Accepted</b>
        <span>
          {CV_CHECK} session with {YUSUF.name} is confirmed.
        </span>
      </span>
    </Part>
    <Part at={0.25} className={cx(styles.card, styles.request, styles.later)}>
      <DateTile over="Tue" day={6} />
      <span className={styles.grow}>
        <b>
          {SOP_REVIEW} session with {NGOZI.name}
        </b>
        <span className={styles.label}>9:30 am to 10:30 am · Respond within 9 days</span>
      </span>
    </Part>
    <Part at={0.35} className={styles.offers}>
      <span className="eyebrow">Your sessions</span>
      <span className={styles.offered}>
        {SESSIONS.map(({ icon, name, minutes }) => (
          <span key={name} className={styles.offer}>
            <Icon name={icon} size={16} />
            {name}
            <span className={styles.quiet}>· {minutes} min</span>
          </span>
        ))}
        <span className={cx(styles.offer, styles.create)}>
          <Icon name="add" size={16} />
          Create session
        </span>
      </span>
    </Part>
  </Screen>
);

const WEEK = [
  { day: 'Mon', hours: { from: '7:00 am', to: '8:00 am' } },
  { day: 'Tue', hours: { from: '6:00 pm', to: '7:30 pm' }, opensAt: 1.4 },
  { day: 'Wed' },
  { day: 'Thu', hours: { from: '5:00 pm', to: '6:00 pm' } },
  { day: 'Fri' },
  { day: 'Sat', hours: { from: '10:00 am', to: '11:00 am' } },
] satisfies readonly HoursDayProps[];
const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
/** A month that starts on a Tuesday. Its open days are the ones of the week beside it. */
const MONTH_STARTS = 2;
const OPEN_DAYS = [1, 2, 4, 6];
const BOOKED = [8, 17, 28];
const BLOCKED = 24;
const stateOf = (date: number) => {
  if (date === BLOCKED) return cx('motion-loop', styles.blocked);
  if (BOOKED.includes(date)) return styles.booked;
  return OPEN_DAYS.includes((date - 1 + MONTH_STARTS) % 7) ? styles.available : undefined;
};

/** A day opens in the week, and another is blocked in the month. */
export const CalendarScreen = () => (
  <Screen className={styles.page}>
    <Heading title="Your calendar" sub="Set your availability and manage days off.">
      <span className={styles.status}>
        <LiveDot tone="green" />
        <span>
          <b>Available</b>
          <span className={styles.wide}>Mentees can book you</span>
        </span>
        <Switch on />
      </span>
    </Heading>
    <span className={styles.plan}>
      <Part at={0.1} className={styles.card}>
        <span className={styles.split}>
          <b>Weekly availability</b>
          <Chip tone="quiet" size="sm">
            4.5 hrs a week
          </Chip>
        </span>
        <span>
          {WEEK.map((one) => (
            <HoursDay key={one.day} {...one} />
          ))}
        </span>
      </Part>
      <Part at={0.2} className={cx(styles.card, styles.monthCard)}>
        <b>Month at a glance</b>
        <span className={styles.dates}>
          {DAYS.map((day, i) => (
            <span key={i} className={styles.weekday}>
              {day}
            </span>
          ))}
          {Array.from({ length: 30 }, (_, i) => (
            <span
              key={i}
              className={cx(styles.day, stateOf(i + 1))}
              style={i === 0 ? { gridColumnStart: MONTH_STARTS + 1 } : undefined}
            >
              {i + 1}
            </span>
          ))}
        </span>
        <span className={styles.legend}>
          <span className={styles.isAvailable}>Available</span>
          <span className={styles.isBooked}>Booked</span>
          <span className={styles.isBlocked}>Blocked</span>
        </span>
      </Part>
    </span>
    <span className={styles.rules}>
      <Part at={0.35} className={cx(styles.card, styles.rule)}>
        <Icon name="calendar_month" size={20} />
        <span className={styles.grow}>
          <b>Google Calendar</b>
          <span className={styles.connected}>
            <Icon name="check_circle" size={14} />
            Connected
          </span>
        </span>
      </Part>
      <Part at={0.45} className={cx(styles.card, styles.rule)}>
        <Icon name="rule" size={20} />
        <span className={styles.grow}>
          <b>Booking rules</b>
          <span className={styles.quiet}>60 min · 24 hrs notice · 15 min buffer</span>
        </span>
      </Part>
    </span>
  </Screen>
);

const Says = ({
  at,
  mine,
  className,
  children,
}: {
  at: number;
  mine?: boolean;
  className?: string;
  children: ReactNode;
}) => (
  <SpeechBubble
    mine={mine}
    className={cx('motion-loop motion-rise', mine ? styles.mine : styles.theirs, className)}
    style={motionDelay(0.15 + at)}
  >
    {children}
  </SpeechBubble>
);

const THREADS = [
  { ...YUSUF, at: '9:41 am', says: `Sent a file: ${CV}`, unread: 2 },
  { ...NGOZI, at: '8:15 am', says: 'Thank you, see you Tuesday!' },
  { ...TAOFEEQ, at: 'Mon', says: 'You: Sent you the template' },
];

export const MessagesScreen = () => (
  <Screen className={styles.messages}>
    <span className={styles.mail}>
      <span className={styles.inbox}>
        <ScreenTitle>Messages</ScreenTitle>
        <DrawnSearch quiet small className={styles.find}>
          Search by name or school
        </DrawnSearch>
        {THREADS.map((thread, i) => (
          <ChatRow
            key={thread.name}
            {...thread}
            size={34}
            className={cx(styles.thread, i === 0 && styles.reading)}
          />
        ))}
      </span>
      <span className={styles.chat}>
        <PersonRow
          photo={null}
          {...YUSUF}
          study="Next session Mon 28, 9:00 am"
          size={34}
          className={styles.with}
        />
        <span className={styles.said}>
          <Part at={0} className={styles.private}>
            <Chip tone="quiet" size="sm" icon="lock">
              Only you and Yusuf can see this chat.
            </Chip>
          </Part>
          <Says at={0.5}>
            Hi! I just booked the CV check. Can I also share my program shortlist before we meet?
          </Says>
          <Says at={1.2} className={styles.file}>
            <Icon name="picture_as_pdf" size={22} className={styles.pdf} />
            <span className={styles.grow}>
              <b>{CV}</b>
              <span className={styles.small}>240 KB</span>
            </span>
            <Icon name="download" size={18} />
          </Says>
          <Says mine at={2.8}>
            Of course. Send it over and I’ll read both before Monday.
          </Says>
          <Part at={3.6} className={cx(styles.small, styles.read)}>
            Read
          </Part>
        </span>
        <span className={styles.write}>
          <span className={styles.box}>Write a message…</span>
          <IconTile name="send" size={34} iconSize={16} round className={styles.send} />
        </span>
      </span>
    </span>
  </Screen>
);

const IN_CALL = [{ initials: 'AB', name: 'Amina Bello (you)' }, YUSUF];

/** The call has the whole window: in the app it is a page of its own. */
export const SessionScreen = () => (
  <span className={styles.session}>
    <CallScreen who={YUSUF} label={`${YUSUF.name} · Mentee`} self="Amina">
      <span className={styles.title}>
        <Chip tone="live">Live now</Chip>
        <b>{CV_CHECK} with Yusuf</b>
        <span className={styles.wide}>Ends 9:30 am · 12 min left</span>
      </span>
    </CallScreen>
    <span className={styles.info}>
      <b className={styles.what}>Session info</b>
      <Part at={0.2} className={styles.card}>
        <b>{CV_CHECK}</b>
        <span className={styles.label}>Mon 28, 9:00 am to 9:30 am</span>
      </Part>
      <Part at={0.35} className={styles.card}>
        <b>In this call</b>
        {IN_CALL.map(({ initials, name }, i) => (
          <Part key={name} at={0.8 * (i + 1)}>
            <PersonRow
              photo={null}
              initials={initials}
              name={name}
              study="Here now"
              size={30}
              className={styles.caller}
            />
          </Part>
        ))}
      </Part>
      <Part at={2.4} className={styles.tracked}>
        <Icon name="check_circle" size={16} />
        <span>Attendance is tracked, so every session counts toward your session analytics.</span>
      </Part>
    </span>
  </span>
);
