import type { ReactNode } from 'react';
import type { Locale } from '@/content/types';
import '@/styles/globals.css';

/** The <html> and <body> shared by the English and Malay root layouts. */
export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
