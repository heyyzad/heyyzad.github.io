import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { pad2 } from '@/lib/format';
import { SecHead } from './SecHead';

const STEPS = [
  [UI.step1, UI.step1Text],
  [UI.step2, UI.step2Text],
  [UI.step3, UI.step3Text],
  [UI.step4, UI.step4Text],
] as const;

/** Section "How I work": four steps; the line between them draws with the scroll (see scroll.ts). */
export function HowItGoes({ locale }: { locale: Locale }) {
  return (
    <section className="how" id="how">
      <SecHead title={UI.s_how[locale]} count={STEPS.length} />
      <div className="steps-wrap" id="stepsWrap">
        <i className="steps-line" aria-hidden="true">
          <i />
        </i>
        <ol className="steps">
          {STEPS.map(([title, text], i) => (
            <li key={i} className="step">
              <span className="step-n">{pad2(i + 1)}</span>
              <h3>{title[locale]}</h3>
              <p>{text[locale]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
