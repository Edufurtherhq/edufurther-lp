import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Looping } from '@/components/atoms/Looping/Looping';
import { motionDelay } from '@/lib/motion/delay';
import type { Mentor } from '@/lib/backend';
import {
  GLOBE,
  GLOBE_RADIUS,
  globeStops,
  onBox,
  route,
  stops,
  WORLD,
  type Traveller,
} from '@/lib/routeMap';
import { cx } from '@/lib/utils/cx';
import styles from './RouteMap.module.css';

type RouteMapProps = {
  /** Mentors to pin where they studied. Those without a photo are left out, and on a globe those without a school. */
  people?: readonly (Traveller & Partial<Pick<Mentor, 'school'>>)[];
  /** How many routes to draw on a flat map. A globe has five. */
  routes?: number;
  /**
   * light: a white card. dark: a faint backdrop that fills its parent, for words on top.
   * globe: the round one, whose pins say the school.
   */
  tone?: 'light' | 'dark' | 'globe';
  /** The label on Lagos. */
  origin?: string;
  /** On top of the map. It stops with the map too. */
  children?: ReactNode;
};

/** Routes out of Lagos to where mentors have studied. Decoration: it says nothing the page doesn't. */
export function RouteMap({
  people = [],
  routes = 5,
  tone = 'light',
  origin,
  children,
}: RouteMapProps) {
  const globe = tone === 'globe';
  const map = globe ? GLOBE : WORLD;
  const found = globe
    ? globeStops(people.map((who) => ({ ...who, school: who.school ?? null })))
    : stops(people, routes);
  return (
    <Looping
      label="Map"
      className={styles[tone]}
      style={{ '--shape': `${map.width} / ${map.height}` } as CSSProperties}
      buttonClassName={styles.pause}
    >
      <div aria-hidden="true" className={styles.panel}>
        <svg
          className={styles.drawing}
          viewBox={`0 ${map.top} ${map.width} ${map.height}`}
          preserveAspectRatio={tone === 'dark' ? 'xMidYMid slice' : undefined}
          focusable="false"
        >
          {/* Their own files: 40 KB of coastline each, fetched once and kept out of every page. */}
          {globe ? (
            <>
              <circle cx="50%" cy="50%" r={GLOBE_RADIUS + 24} className={styles.halo} />
              <circle cx="50%" cy="50%" r={GLOBE_RADIUS} className={styles.sea} />
              <use href="/map/globe.svg#lines" className={styles.lines} />
              <use href="/map/globe.svg#land" className={styles.land} />
            </>
          ) : (
            <use href="/map/world.svg#land" className={styles.land} />
          )}
          {found.map(({ at, who }, i) => {
            const line = route(at, map);
            return (
              <g key={line} style={motionDelay(i * 0.9)}>
                <path d={line} className={cx('motion-loop', styles.route)} />
                <circle
                  r={tone === 'dark' ? 3.2 : 4}
                  className={cx('motion-loop', styles.traveller)}
                  style={{ offsetPath: `path("${line}")` }}
                />
                {!who && <circle cx={at.x} cy={at.y} r={3.5} className={styles.stop} />}
                {!who && tone === 'dark' && (
                  <circle
                    cx={at.x}
                    cy={at.y}
                    r={10}
                    className={cx('motion-loop', styles.ping, styles.small)}
                  />
                )}
              </g>
            );
          })}
          <circle
            cx={map.origin.x}
            cy={map.origin.y}
            r={18}
            className={cx('motion-loop', styles.ping)}
          />
          <circle cx={map.origin.x} cy={map.origin.y} r={7} className={styles.origin} />
        </svg>
        {/* Under the pins, so it never covers a face. */}
        {origin && (
          <span className={styles.you} style={onBox(map.origin, map)}>
            <Chip tone="dark" size={globe ? undefined : 'sm'}>
              {origin}
            </Chip>
          </span>
        )}
        {found.map(
          ({ at, who, label }, i) =>
            who && (
              <span
                key={who.handle}
                className={styles.pin}
                style={{ ...onBox(at, map), ...motionDelay(0.6 + i * 0.15) }}
              >
                <span className={cx(styles.stand, globe && 'motion-loop motion-float')}>
                  <Avatar
                    src={who.photo}
                    initials={who.initials}
                    alt=""
                    size={globe ? 52 : 44}
                    className={styles.face}
                  />
                  <span className={styles.label}>
                    <Chip tone="white" size={globe ? undefined : 'sm'}>
                      {label}
                    </Chip>
                  </span>
                </span>
              </span>
            ),
        )}
      </div>
      {children}
    </Looping>
  );
}
