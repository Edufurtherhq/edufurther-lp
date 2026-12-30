import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Looping } from '@/components/atoms/Looping/Looping';
import { motionDelay } from '@/lib/motion/delay';
import { MAP, onBox, ORIGIN, route, stops, type Traveller } from '@/lib/routeMap';
import { cx } from '@/lib/utils/cx';
import styles from './RouteMap.module.css';

type RouteMapProps = {
  /** Mentors to pin where they studied. Those without a photo are left out. */
  people?: readonly Traveller[];
  /** How many routes to draw. */
  routes?: number;
  /** light: a white card. dark: a faint backdrop that fills its parent, for words on top. */
  tone?: 'light' | 'dark';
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
  const found = stops(people, routes);
  return (
    <Looping
      label="Map"
      className={cx(styles.map, styles[tone])}
      style={{ '--shape': `${MAP.width} / ${MAP.height}` } as CSSProperties}
      buttonClassName={styles.pause}
    >
      <div aria-hidden="true" className={styles.panel}>
        <svg
          className={styles.drawing}
          viewBox={`0 ${MAP.top} ${MAP.width} ${MAP.height}`}
          preserveAspectRatio={tone === 'dark' ? 'xMidYMid slice' : undefined}
          focusable="false"
        >
          {/* Its own file: 40 KB of coastline, fetched once and kept out of every page. */}
          <use href="/map/world.svg#land" className={styles.land} />
          {found.map(({ at, who }, i) => {
            const line = route(at);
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
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r={18} className={cx('motion-loop', styles.ping)} />
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r={7} className={styles.origin} />
        </svg>
        {/* Under the pins, so it never covers a face. */}
        {origin && (
          <span className={styles.you} style={onBox(ORIGIN)}>
            <Chip tone="dark" size="sm">
              {origin}
            </Chip>
          </span>
        )}
        {found.map(
          ({ at, who }, i) =>
            who && (
              <span
                key={who.handle}
                className={styles.pin}
                style={{ ...onBox(at), ...motionDelay(0.6 + i * 0.15) }}
              >
                <Avatar src={who.photo} initials={who.initials} alt="" className={styles.face} />
                <span className={styles.label}>
                  <Chip tone="white" size="sm">
                    {who.label ?? who.country}
                  </Chip>
                </span>
              </span>
            ),
        )}
      </div>
      {children}
    </Looping>
  );
}
