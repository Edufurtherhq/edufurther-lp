'use client';

import type { FormEvent } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Input, Select } from '@/components/atoms/Input/Input';
import { COUNTRIES } from '@/content/countries';
import { track } from '@/lib/analytics/events';
import { readCampaign, withCampaign } from '@/lib/campaign';
import { explore, pageAt } from '@/lib/links';
import styles from './SearchForm.module.css';

export type SearchFormProps = {
  /** What the first field takes. Read out as its name; shown as its hint. */
  label: string;
  placeholder: string;
  countryLabel: string;
  /** The first choice, for no country in particular. The country's label if there is none. */
  anyCountry?: string;
  cta: string;
};

/**
 * Finds a mentor in the app. It is a plain form that opens the app's list, so it
 * works before scripts load; with them it leaves out empty fields and is counted.
 */
export function SearchForm({
  label,
  placeholder,
  countryLabel,
  anyCountry = countryLabel,
  cta,
}: SearchFormProps) {
  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const q = String(form.get('q')).trim();
    const country = String(form.get('country'));
    const page = pageAt(window.location.pathname);
    // What they typed is never sent, only whether they typed.
    if (page) track('search_started', { page, has_query: q !== '', country: country || null });
    window.location.assign(
      withCampaign(explore({ q, country }), readCampaign(window.location.search)),
    );
  };
  return (
    <form role="search" action={explore()} className={styles.bar} onSubmit={search}>
      <label className={styles.part}>
        <Icon name="search" size={24} className={styles.icon} />
        <span className="sr-only">{label}</span>
        <Input bare type="search" name="q" placeholder={placeholder} enterKeyHint="search" />
      </label>
      <label className={styles.part}>
        <Icon name="public" size={24} className={styles.icon} />
        <span className="sr-only">{countryLabel}</span>
        <Select
          bare
          name="country"
          className={styles.country}
          options={[{ value: '', label: anyCountry }, ...COUNTRIES]}
        />
      </label>
      <Button type="submit" size="pill" className={styles.go}>
        {cta}
      </Button>
    </form>
  );
}
