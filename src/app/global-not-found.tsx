import type { Metadata } from 'next';
import { Document } from '@/components/shell/Document';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: false } };

export default function GlobalNotFound() {
  return (
    <Document locale="en">
      <main>Page not found</main>
    </Document>
  );
}
