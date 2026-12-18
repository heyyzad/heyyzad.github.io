'use client';

import { Moon, Sun } from '@/components/icons';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { switchTheme, useTheme } from '@/lib/theme';

/** Dark and light switch. Which icon shows is decided by CSS from <html data-theme>. */
export function ThemeSwitch({ locale }: { locale: Locale }) {
  const theme = useTheme();
  return (
    <button
      type="button"
      className="theme"
      aria-label={(theme === 'dark' ? UI.toLight : UI.toDark)[locale]}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        switchTheme(theme === 'dark' ? 'light' : 'dark', r.left + r.width / 2, r.top + r.height / 2);
      }}
    >
      <Sun className="i-sun" size={18} />
      <Moon className="i-moon" size={18} />
    </button>
  );
}
