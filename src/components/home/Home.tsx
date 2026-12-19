import { JsonLd } from '@/components/JsonLd';
import { Bar } from '@/components/shell/Bar';
import { FloatingWa } from '@/components/shell/FloatingWa';
import { SECTIONS, type SectionId } from '@/components/shell/sections';
import { PROJECTS } from '@/content/projects';
import type { Locale } from '@/content/types';
import { SKILL_RIBBON, TOOL_RIBBON, UI } from '@/content/ui';
import { faqLd, personLd, profileLd, websiteLd } from '@/lib/seo';
import { Background } from './Background';
import { Contact } from './Contact';
import { Faq } from './Faq';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { HomeEffects } from './HomeEffects';
import { HowItGoes } from './HowItGoes';
import { InternalRows } from './InternalRows';
import { Ribbons } from './Ribbons';
import { WhatIDo } from './WhatIDo';
import { Work } from './Work';

/** The home page, the same for both languages. */
export function Home({ locale }: { locale: Locale }) {
  const barText = {
    labels: Object.fromEntries(SECTIONS.map((s) => [s.id, s.label[locale]])) as Record<SectionId, string>,
    who: UI.who[locale],
    whoShort: UI.whoShort[locale],
    menu: UI.menu[locale],
    work: UI.sWork[locale],
    workCount: PROJECTS.filter((p) => p.type === 'public').length,
  };
  return (
    <>
      <Background />
      <Bar locale={locale} />
      <main>
        <Hero locale={locale} />
        <Ribbons skills={SKILL_RIBBON.map((s) => s[locale])} tools={TOOL_RIBBON} />
        <p className="sr">{UI.srTools[locale]}</p>
        <p className="sr">{UI.srSkills[locale]}</p>
        <WhatIDo locale={locale} />
        <Work locale={locale} />
        <InternalRows locale={locale} />
        <HowItGoes locale={locale} />
        <Faq locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <FloatingWa locale={locale} />
      <HomeEffects text={barText} />
      <JsonLd data={[personLd(), websiteLd(), profileLd(locale), faqLd(locale)]} />
    </>
  );
}
