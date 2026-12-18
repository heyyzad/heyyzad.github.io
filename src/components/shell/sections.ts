import type { L10n } from '@/content/types';
import { UI } from '@/content/ui';

export type SectionId = 'top' | 'do' | 'work' | 'more' | 'how' | 'faq' | 'contact';

/** Home page sections in order; `nav` marks the ones the wide bar lists. */
export const SECTIONS: readonly { id: SectionId; label: L10n; nav: boolean }[] = [
  { id: 'top', label: UI.menuStart, nav: false },
  { id: 'do', label: UI.s_do, nav: true },
  { id: 'work', label: UI.sWork, nav: true },
  { id: 'more', label: UI.s_more, nav: true },
  { id: 'how', label: UI.s_how, nav: true },
  { id: 'faq', label: UI.faq, nav: false },
  { id: 'contact', label: UI.s_contact, nav: false },
];

/** Background glow colour per section; the hero and the reel use their project's colour. */
export const SECTION_TINT: Record<Exclude<SectionId, 'top' | 'work'>, string> = {
  do: '#5FB3A1',
  more: '#6C7BFF',
  how: '#F0A030',
  faq: '#25D366',
  contact: '#25D366',
};
