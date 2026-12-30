import { Button } from '@/components/atoms/Button/Button';
import { MessagePage } from '@/components/templates/MessagePage/MessagePage';
import { SOON } from '@/content/soon';
import { explore, pagePath } from '@/lib/links';
import { fullTitle } from '@/lib/seo/pageMetadata';

export const metadata = { title: fullTitle('Page not found') };

export default function NotFound() {
  return (
    <MessagePage
      active="home"
      title="We can’t find that page"
      lead="It may have moved, or the address may have a typo."
    >
      <Button href={pagePath('home')}>Go to Home</Button>
      <Button variant="secondary-outlined" href={explore()}>
        {SOON.mentee.action}
      </Button>
    </MessagePage>
  );
}
