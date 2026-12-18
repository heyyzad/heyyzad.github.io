import { SITE } from '@/content/site';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { AskForm } from './AskForm';

const ABOUT = [UI.about1, UI.about2, UI.about3, UI.about4];
const external = { target: '_blank', rel: 'noopener' } as const;

/** Section "Contact": the big WhatsApp button, email and GitHub, a row for recruiters, and About. */
export function Contact({ locale }: { locale: Locale }) {
  const shout = UI.shoutB[locale];
  return (
    <section className="contact" id="contact">
      <div className="rip" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <h2 className="shout">
        <span>{UI.shoutA[locale]}</span>{' '}
        <span className="shout-o" id="shoutO" data-fill={shout}>
          {shout}
        </span>
      </h2>
      <div className="contact-grid">
        <div>
          <AskForm locale={locale} />
          <p className="also">
            <span>{UI.orEmail[locale]}</span> <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <i aria-hidden="true">/</i>
            <a href={SITE.github} {...external}>GitHub</a>
          </p>
          <p className="also recruit">
            <span>{UI.recruiters[locale]}</span> <a href={SITE.linkedin} {...external}>LinkedIn</a>
            <i aria-hidden="true">/</i>
            <a href={SITE.github} {...external}>GitHub</a>
            <i aria-hidden="true">/</i>
            <a href={`mailto:${SITE.email}`}>{UI.email[locale]}</a>
          </p>
        </div>
        <div className="about">
          {ABOUT.map((p, i) => (
            <p key={i}>{p[locale]}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
