import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main>Page not found</main>
      </body>
    </html>
  );
}
