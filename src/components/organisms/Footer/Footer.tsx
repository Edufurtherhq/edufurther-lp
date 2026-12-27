import Link from 'next/link';
import type { ReactNode } from 'react';
import { Logo } from '@/components/atoms/Logo/Logo';
import { RolePills } from '@/components/molecules/RolePills/RolePills';
import { TOOLS } from '@/content/tools';
import { faq, LEGAL, login, SOCIAL, SUPPORT_EMAIL, support, type PageKey } from '@/lib/links';
import { posthogKey } from '@/lib/config/env';
import { cx } from '@/lib/utils/cx';
import { CookieChoices } from './CookieChoices';
import styles from './Footer.module.css';
import { Wordmark } from './Wordmark';

const [emailName, emailHost] = SUPPORT_EMAIL.split('@');

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className={cx('eyebrow', styles.heading)}>{title}</h2>
      <ul className={styles.list}>{children}</ul>
    </div>
  );
}

function Item({ href, children }: { href: string; children: ReactNode }) {
  const Tag = href.startsWith('/') ? Link : 'a';
  return (
    <li>
      <Tag href={href} className={styles.link}>
        {children}
      </Tag>
    </li>
  );
}

export function Footer({ active }: { active: PageKey }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.top}>
          <div className={styles.about}>
            <Logo tone="inverse" height={32} />
            <p>Grad school mentorship from people who’ve already made it there.</p>
          </div>
          <RolePills label="Choose your page, footer" tone="dark" active={active} />
        </div>

        <div className={styles.columns}>
          <Column title="Get help">
            {/* The nav drops its own on phones. */}
            <Item href={login()}>Log in</Item>
            <Item href={faq(active)}>FAQ</Item>
            <Item href={support()}>
              {/* A narrow column breaks after the @, never mid-word. */}
              {emailName}@<wbr />
              {emailHost}
            </Item>
          </Column>
          <Column title="Free tools">
            {TOOLS.map(({ name, href }) =>
              href ? (
                <Item key={name} href={href}>
                  {name}
                </Item>
              ) : (
                <li key={name} className={styles.soon}>
                  {name} <span>Coming soon</span>
                </li>
              ),
            )}
          </Column>
          <Column title="Follow us">
            {SOCIAL.map(({ label, href }) => (
              <Item key={label} href={href}>
                {label}
              </Item>
            ))}
          </Column>
          <Column title="Legal">
            {LEGAL.map(({ label, href }) => (
              <Item key={label} href={href}>
                {label}
              </Item>
            ))}
            {posthogKey() && (
              <li>
                <CookieChoices className={styles.link} />
              </li>
            )}
          </Column>
        </div>

        <p className={styles.copyright}>© {new Date().getFullYear()} EduFurther</p>
      </div>
      <Wordmark />
    </footer>
  );
}
