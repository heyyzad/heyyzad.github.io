'use client';

import { useState } from 'react';
import { WaButton } from '@/components/shell/WaButton';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { type Topic } from '@/lib/wa';

const TOPICS = [
  { value: 'site', label: UI.topicSite, text: UI.msgSite },
  { value: 'system', label: UI.topicSystem, text: UI.msgSystem },
  { value: 'care', label: UI.topicCare, text: UI.msgCare },
] as const;

/** "What do you need?": the chosen topic is added to the WhatsApp message. */
export function AskForm({ locale }: { locale: Locale }) {
  const [topic, setTopic] = useState<Topic>('none');
  const picked = TOPICS.find((t) => t.value === topic);
  return (
    <form className="ask" id="ask" onSubmit={(e) => e.preventDefault()}>
      <p className="ask-l">{UI.askLabel[locale]}</p>
      <div className="ask-opts">
        {TOPICS.map((t) => (
          <label key={t.value}>
            <input type="radio" name="topic" value={t.value} checked={topic === t.value} onChange={() => setTopic(t.value)} />
            <span>{t.label[locale]}</span>
          </label>
        ))}
      </div>
      <p className="ask-msg" id="askMsg">
        {UI.msgBase[locale] + (picked ? picked.text : UI.msgNone)[locale]}
      </p>
      <WaButton locale={locale} size="big" topic={topic} />
    </form>
  );
}
