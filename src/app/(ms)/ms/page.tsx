import { Home } from '@/components/home/Home';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ locale: 'ms' });

export default function Page() {
  return <Home locale="ms" />;
}
