import type { ReactNode } from 'react';
import { Document } from '@/components/shell/Document';

export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale="ms">{children}</Document>;
}
