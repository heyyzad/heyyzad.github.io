import { FAQ } from '@/content/faq';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { pad2 } from '@/lib/format';
import { SecHead } from './SecHead';

/** Short questions near Contact, folded until opened. Works without scripts. */
export function Faq({ locale }: { locale: Locale }) {
  return (
    <section className="faq" id="faq">
      <SecHead title={UI.faq[locale]} count={FAQ.length} />
      <ol className="faq-list">
        {FAQ.map((f, i) => (
          <li key={i}>
            <details className="faq-i">
              <summary className="faq-q">
                <span className="row-n">{pad2(i + 1)}</span>
                <span className="faq-t">{f.q[locale]}</span>
                <i className="row-plus" aria-hidden="true" />
              </summary>
              <p className="faq-a">{f.a[locale]}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
