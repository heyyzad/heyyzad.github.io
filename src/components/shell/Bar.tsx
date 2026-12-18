'use client';

import { useCallback, useRef, useState } from 'react';
import { MenuLines } from '@/components/icons';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { homeHref } from '@/lib/paths';
import { LangSwitch } from './LangSwitch';
import { Menu } from './Menu';
import { SECTIONS } from './sections';
import { ThemeSwitch } from './ThemeSwitch';
import { WaButton } from './WaButton';

/**
 * The home page's top bar. The label in the menu button (#barLabel), the
 * section links' aria-current and the progress line (#prog) are written by the
 * home page's scroll controller, not by React, so scrolling never re-renders.
 */
export function Bar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <header className="bar">
        <button
          ref={button}
          type="button"
          className="bar-who"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(true)}
        >
          <MenuLines size={18} />
          <span className="sr">{UI.menu[locale]}. </span>
          <span id="barLabel">{UI.menu[locale]}</span>
        </button>
        <nav className="bar-nav" aria-label={UI.sections[locale]}>
          {SECTIONS.filter((s) => s.nav).map((s) => (
            <a key={s.id} href={`#${s.id}`} data-sec={s.id}>
              {s.label[locale]}
            </a>
          ))}
        </nav>
        <div className="bar-end">
          <LangSwitch locale={locale} path={homeHref(locale)} />
          <ThemeSwitch locale={locale} />
          <WaButton locale={locale} size="bar" />
        </div>
        <i className="bar-prog" id="prog" />
      </header>
      <Menu locale={locale} open={open} onClose={close} />
    </>
  );
}
