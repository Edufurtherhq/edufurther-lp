import Link from 'next/link';
import { Button } from '@/components/atoms/Button/Button';
import { Logo } from '@/components/atoms/Logo/Logo';
import { RolePills } from '@/components/molecules/RolePills/RolePills';
import { login, pagePath, type PageKey } from '@/lib/links';
import { JoinButton } from './JoinButton';
import { cx } from '@/lib/utils/cx';
import styles from './Nav.module.css';

export function Nav({ active }: { active: PageKey }) {
  return (
    <header className={styles.header}>
      <div className={cx('site-wrap', styles.wrap)}>
        <Link href={pagePath('home')} aria-label="EduFurther home" className={styles.logo}>
          <Logo height={32} alt="" priority markOnPhones />
        </Link>
        <RolePills label="Choose your page" active={active} className={styles.pills} />
        <div className={styles.actions}>
          <Button variant="text" size="sm" href={login()} className={styles.login}>
            Log in
          </Button>
          <JoinButton active={active} />
        </div>
      </div>
    </header>
  );
}
