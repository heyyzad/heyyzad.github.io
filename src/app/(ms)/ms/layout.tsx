import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Document } from '@/components/shell/Document';
import { env } from '@/lib/env';

export const metadata: Metadata = { robots: { index: env.indexable, follow: env.indexable } };

export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale="ms">{children}</Document>;
}
