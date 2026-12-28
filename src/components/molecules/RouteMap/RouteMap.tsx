'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { PauseButton } from '@/components/atoms/PauseButton/PauseButton';
import { useInView } from '@/lib/motion/useInView';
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
};

const wait = (seconds: number) => ({ '--wait': `${seconds.toFixed(2)}s` }) as CSSProperties;

/** Routes out of Lagos to where mentors have studied. Decoration: it says nothing the page doesn't. */
export function RouteMap({ people = [], routes = 5, tone = 'light', origin }: RouteMapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  const found = stops(people, routes);
  return (
    <div
      ref={ref}
      className={cx(styles.map, styles[tone])}
      style={{ '--shape': `${MAP.width} / ${MAP.height}` } as CSSProperties}
      data-motion=""
      data-still={paused || inView === false || undefined}
    >
      <div aria-hidden="true">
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
              <g key={line} style={wait(i * 0.9)}>
                <path d={line} className={styles.route} />
                <circle
                  r={tone === 'dark' ? 3.2 : 4}
                  className={styles.traveller}
                  style={{ offsetPath: `path("${line}")` }}
                />
                {!who && <circle cx={at.x} cy={at.y} r={4} className={styles.stop} />}
              </g>
            );
          })}
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r={18} className={styles.ping} />
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r={7} className={styles.origin} />
        </svg>
        {found.map(
          ({ at, who }) =>
            who && (
              <span key={who.handle} className={styles.pin} style={onBox(at)}>
                <Avatar src={who.photo} initials={who.initials} alt="" className={styles.face} />
                <span className={styles.label}>
                  <Chip tone="white" size="sm">
                    {who.country}
                  </Chip>
                </span>
              </span>
            ),
        )}
        {origin && (
          <span className={styles.you} style={onBox(ORIGIN)}>
            <Chip tone="dark" size="sm">
              {origin}
            </Chip>
          </span>
        )}
      </div>
      <PauseButton
        label="Map"
        paused={paused}
        onToggle={() => setPaused(!paused)}
        className={styles.pause}
      />
    </div>
  );
}
