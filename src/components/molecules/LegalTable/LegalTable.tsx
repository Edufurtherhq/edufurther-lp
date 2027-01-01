import type { ReactNode } from 'react';
import { SideScroll } from '@/components/atoms/SideScroll/SideScroll';
import styles from './LegalTable.module.css';

type LegalTableProps = {
  caption: string;
  head: readonly string[];
  /** The first cell of each row names it. */
  rows: readonly (readonly ReactNode[])[];
};

/** A table inside running text. On a narrow screen it scrolls sideways, by keyboard too. */
export function LegalTable({ caption, head, rows }: LegalTableProps) {
  return (
    <SideScroll label={caption} className={styles.scroll}>
      <table className={styles.table}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((name) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest], i) => (
            <tr key={i}>
              <th scope="row">{first}</th>
              {rest.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </SideScroll>
  );
}
