import type { ReactNode } from 'react';
import type { Locale } from '@/content/types';
import { env } from '@/lib/env';
import { forwardScript, previewForwardScript } from '@/lib/forward-script';
import { THEME_SCRIPT } from '@/lib/theme-script';
import { fontVariables } from '@/styles/fonts';
import '@/styles/globals.css';

/**
 * The <html> and <body> shared by the English and Malay root layouts and the
 * not-found page. Dark until the head script applies a remembered choice;
 * a second head script forwards old mockup links from the home page, and on
 * the not-found page a third forwards links to the old preview address.
 */
export function Document({ locale, notFound = false, children }: { locale: Locale; notFound?: boolean; children: ReactNode }) {
  const preview = notFound ? previewForwardScript(env.basePath) : '';
  return (
    <html lang={locale} className={fontVariables} data-theme="dark" suppressHydrationWarning>
      {/* The App Router root layout owns <head>; the rule below is for the Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: forwardScript(locale) }} />
        {preview && <script dangerouslySetInnerHTML={{ __html: preview }} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
