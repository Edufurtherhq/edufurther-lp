import type { ReactNode } from 'react';
import { AvatarStack, type StackPerson } from '@/components/molecules/AvatarStack/AvatarStack';
import { RouteMap } from '@/components/molecules/RouteMap/RouteMap';
import { EndCard, type EndCardProps } from '../EndCard/EndCard';
import { SearchForm, type SearchFormProps } from '../SearchForm/SearchForm';
import styles from './EndCtaMap.module.css';

type EndCtaMapProps = Pick<EndCardProps, 'title'> & {
  lead?: string;
  /** A few of the people they could talk to. */
  people?: readonly StackPerson[];
  search: SearchFormProps;
  /** One more way on, under the search. */
  children?: ReactNode;
};

/** A page's last word: find someone, over a map of where they went. */
export function EndCtaMap({
  title,
  lead = 'Find someone who’s been there. Ask the questions. Take your next step.',
  people = [],
  search,
  children,
}: EndCtaMapProps) {
  return (
    <EndCard
      title={title}
      lead={lead}
      backdrop={<RouteMap tone="dark" routes={9} />}
      above={people.length > 0 && <AvatarStack people={people} max={5} size={44} />}
    >
      <SearchForm {...search} />
      {children && <p className={styles.more}>{children}</p>}
    </EndCard>
  );
}
