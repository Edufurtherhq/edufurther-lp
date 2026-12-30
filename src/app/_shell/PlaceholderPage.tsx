import { Button } from '@/components/atoms/Button/Button';
import { MessagePage } from '@/components/templates/MessagePage/MessagePage';
import { EMAILS } from '@/content/emails';
import { PAGES } from '@/content/pages';
import { SOON, type SoonPage } from '@/content/soon';
import { cta } from '@/lib/analytics/ctaClicks';
import { signup, support } from '@/lib/links';

const NEXT = {
  mentor: { href: signup('mentor'), target: 'signup_mentor' },
  partner: { href: support(EMAILS.partner), target: 'email' },
} as const;

/** Holds each address until its page ships (PRs L8 and L9). */
export function PlaceholderPage({ page }: { page: SoonPage }) {
  const { lead, action } = SOON[page];
  const { href, target } = NEXT[page];
  return (
    <MessagePage active={page} title={PAGES[page].title} lead={lead}>
      {/* Every "Partner with us" button leads to the form that will be here. */}
      <Button
        id={page === 'partner' ? 'form' : undefined}
        href={href}
        {...cta(`soon_${page}`, target)}
      >
        {action}
      </Button>
    </MessagePage>
  );
}
