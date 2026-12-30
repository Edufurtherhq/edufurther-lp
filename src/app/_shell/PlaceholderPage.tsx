import { Button } from '@/components/atoms/Button/Button';
import { MessagePage } from '@/components/templates/MessagePage/MessagePage';
import { EMAILS } from '@/content/emails';
import { PAGES } from '@/content/pages';
import { SOON } from '@/content/soon';
import { cta } from '@/lib/analytics/ctaClicks';
import { explore, signup, support, type Role } from '@/lib/links';

const NEXT = {
  mentee: { href: explore(), target: 'explore' },
  mentor: { href: signup('mentor'), target: 'signup_mentor' },
  partner: { href: support(EMAILS.partner), target: 'email' },
} as const;

/** Holds each address until its page ships (PRs L6 to L8). */
export function PlaceholderPage({ page }: { page: Role }) {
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
