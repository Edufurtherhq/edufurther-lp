import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Logo } from '@/components/atoms/Logo/Logo';
import { SmartLink } from '@/components/atoms/SmartLink/SmartLink';
import { RolePills } from '@/components/molecules/RolePills/RolePills';
import { EMAILS } from '@/content/emails';
import { PAGES } from '@/content/pages';
import { COMING_SOON, TOOLS } from '@/content/tools';
import { freeTool } from '@/lib/analytics/ctaClicks';
import {
  faq,
  faqPage,
  HELP,
  LEGAL,
  login,
  SOCIAL,
  SUPPORT_EMAIL,
  support,
  type PageKey,
} from '@/lib/links';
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

function Item(props: ComponentPropsWithoutRef<typeof SmartLink>) {
  return (
    <li>
      <SmartLink {...props} className={styles.link} />
    </li>
  );
}

export function Footer({ active }: { active: PageKey }) {
  return (
    <footer className={styles.footer}>
      <div className={cx('site-wrap', styles.wrap)}>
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
            {!PAGES[faqPage(active)].soon && <Item href={faq(active)}>FAQ</Item>}
            {HELP.map(({ label, href }) => (
              <Item key={label} href={href}>
                {label}
              </Item>
            ))}
            <Item href={support(EMAILS[active])}>
              {/* A narrow column breaks after the @, never mid-word. */}
              {emailName}@<wbr />
              {emailHost}
            </Item>
          </Column>
          <Column title="Free tools">
            {TOOLS.map(({ name, href }) =>
              href ? (
                <Item key={name} href={href} {...freeTool(name)}>
                  {name}
                </Item>
              ) : (
                <li key={name} className={styles.soon}>
                  {name} <span>{COMING_SOON}</span>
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
