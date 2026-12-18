import type { ReactNode } from 'react';
import type { Locale } from '@/content/types';
import { forwardScript } from '@/lib/forward-script';
import { THEME_SCRIPT } from '@/lib/theme-script';
import { fontVariables } from '@/styles/fonts';
import '@/styles/globals.css';

/**
 * The <html> and <body> shared by the English and Malay root layouts and the
 * not-found page. Dark until the head script applies a remembered choice;
 * a second head script forwards old mockup links from the home page.
 */
export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={fontVariables} data-theme="dark" suppressHydrationWarning>
      {/* The App Router root layout owns <head>; the rule below is for the Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: forwardScript(locale) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
