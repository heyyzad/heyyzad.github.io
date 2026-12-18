import { LangSwitch } from '@/components/shell/LangSwitch';
import { ThemeSwitch } from '@/components/shell/ThemeSwitch';
import type { Locale } from '@/content/types';

/** Language and theme. In the top strip from 900px wide; on phones at the foot of the facts (CSS picks one). */
export function Prefs({ locale, path, place }: { locale: Locale; path: string; place: 'strip' | 'foot' }) {
  return (
    <div className={place === 'strip' ? 'v-prefs' : 'v-prefs-foot'}>
      <LangSwitch locale={locale} path={path} />
      <ThemeSwitch locale={locale} />
    </div>
  );
}
