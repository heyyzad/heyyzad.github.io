import { SITE } from '@/content/site';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';

export type Topic = 'site' | 'system' | 'care' | 'none';

const TOPIC_TEXT = { site: UI.msgSite, system: UI.msgSystem, care: UI.msgCare, none: UI.msgNone } as const;

const link = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** A wa.me link with a greeting in the page's language, plus the chosen topic if any. */
export function waHref(locale: Locale, topic?: Topic): string {
  return link(UI.msgBase[locale] + (topic ? TOPIC_TEXT[topic][locale] : ''));
}

/** From a project page: the greeting names the project, so the first message says what the visitor has in mind. */
export function waProjectHref(locale: Locale, name: string): string {
  return link(UI.msgBase[locale] + UI.msgProject[locale].replace('{name}', name));
}
