import { Button } from '@/components/atoms/Button/Button';
import { MessagePage } from '@/components/templates/MessagePage/MessagePage';
import { EMAILS } from '@/content/emails';
import { PAGES } from '@/content/pages';
import { PARTNERS_SOON } from '@/content/soon';
import { cta } from '@/lib/analytics/ctaClicks';
import { support } from '@/lib/links';

/** Holds the Partners address until its page ships (L6). */
export function PlaceholderPage() {
  return (
    <MessagePage active="partner" title={PAGES.partner.title} lead={PARTNERS_SOON.lead}>
      {/* Every "Partner with us" button leads to the form that will be here. */}
      <Button id="form" href={support(EMAILS.partner)} {...cta('soon_partner', 'email')}>
        {PARTNERS_SOON.action}
      </Button>
    </MessagePage>
  );
}
