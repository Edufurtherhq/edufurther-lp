import { useId, type ReactNode } from 'react';
import { AvatarStack, type StackPerson } from '@/components/molecules/AvatarStack/AvatarStack';
import { RouteMap } from '@/components/molecules/RouteMap/RouteMap';
import { SectionHeader, type TitlePart } from '@/components/molecules/SectionHeader/SectionHeader';
import { SearchForm, type SearchFormProps } from '../SearchForm/SearchForm';
import styles from './EndCtaMap.module.css';

type EndCtaMapProps = {
  title: readonly TitlePart[];
  lead: string;
  /** A few of the people they could talk to. */
  people?: readonly StackPerson[];
  search: SearchFormProps;
  /** One more way on, under the search. */
  children?: ReactNode;
};

/** A page's last word: find someone, over a map of where they went. */
export function EndCtaMap({ title, lead, people = [], search, children }: EndCtaMapProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.card} data-motion="">
      <RouteMap tone="dark" routes={9} />
      <div className={styles.words}>
        {people.length > 0 && <AvatarStack people={people} max={5} size={44} />}
        <div className={styles.title}>
          <SectionHeader id={id} title={title} lead={lead} align="center" tone="dark" />
        </div>
        <SearchForm {...search} />
        {children && <p className={styles.more}>{children}</p>}
      </div>
    </section>
  );
}
