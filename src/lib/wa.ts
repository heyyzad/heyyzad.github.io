import { SITE } from '@/content/site';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';

export type Topic = 'site' | 'system' | 'care' | 'none';

const TOPIC_TEXT = { site: UI.msgSite, system: UI.msgSystem, care: UI.msgCare, none: UI.msgNone } as const;

/** A wa.me link with a greeting in the page's language, plus the chosen topic if any. */
export function waHref(locale: Locale, topic?: Topic): string {
  const text = UI.msgBase[locale] + (topic ? TOPIC_TEXT[topic][locale] : '');
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
