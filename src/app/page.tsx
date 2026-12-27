import { PlaceholderPage } from './_shell/PlaceholderPage';
import { pageMetadata } from '@/lib/seo/pageMetadata';

export const metadata = pageMetadata('home');

export default function HomePage() {
  return <PlaceholderPage page="home" />;
}
