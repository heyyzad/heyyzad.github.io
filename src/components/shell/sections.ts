import { UI } from '@/content/ui';
import type { L10n } from '@/content/types';

export type SectionId = 'top' | 'do' | 'work' | 'more' | 'how' | 'faq' | 'contact';

/** Home page sections in order; `nav` marks the ones the wide bar lists. */
export const SECTIONS: readonly { id: SectionId; label: L10n; nav: boolean }[] = [
  { id: 'top', label: UI.menuStart, nav: false },
  { id: 'do', label: UI.s_do, nav: true },
  { id: 'work', label: UI.sWork, nav: true },
  { id: 'more', label: UI.s_more, nav: true },
  { id: 'how', label: UI.s_how, nav: true },
  { id: 'contact', label: UI.s_contact, nav: false },
];
