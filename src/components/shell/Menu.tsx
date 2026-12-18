'use client';

import { useEffect, useRef } from 'react';
import { Close } from '@/components/icons';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { SECTIONS } from './sections';

type Props = { locale: Locale; open: boolean; onClose: () => void };

/** Full-screen list of the home page's sections. Focus stays inside while it is open. */
export function Menu({ locale, open, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = ref.current!;
    dialog.querySelector<HTMLButtonElement>('button')?.focus();
    document.body.classList.add('is-locked');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const items = dialog.querySelectorAll<HTMLElement>('button,a[href]');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [open, onClose]);

  return (
    <div
      ref={ref}
      className="menu"
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label={UI.menu[locale]}
      hidden={!open}
      onClick={(e) => (e.target as Element).closest('a') && onClose()}
    >
      <div className="menu-top">
        <span>{UI.who[locale]}</span>
        <button type="button" className="icon" aria-label={UI.close[locale]} onClick={onClose}>
          <Close size={20} />
        </button>
      </div>
      <nav className="menu-list" aria-label={UI.sections[locale]}>
        {SECTIONS.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} data-sec={s.id} style={{ '--i': i } as React.CSSProperties}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <span>{s.label[locale]}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
