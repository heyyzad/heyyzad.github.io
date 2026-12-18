import type { ReactNode } from 'react';
import type { Locale, Project } from '@/content/types';
import { UI } from '@/content/ui';

type Row = { label: string; value: ReactNode };

/** The project's facts as a definition list: objective, role, decision, stack, skills and, where asked, highlights. */
export function Spec({ project: p, locale, withProof }: { project: Project; locale: Locale; withProof: boolean }) {
  const rows: (Row | false | undefined)[] = [
    { label: UI.lGoal[locale], value: p.goal[locale] },
    { label: UI.lRole[locale], value: p.role[locale] },
    p.why && { label: UI.lWhy[locale], value: p.why[locale] },
    {
      label: UI.lStack[locale],
      value: (
        <span className="spec-stack">
          {p.stack.map((s) => (
            <i key={s}>{s}</i>
          ))}
        </span>
      ),
    },
    { label: UI.lSkills[locale], value: p.skills.map((s) => s[locale]).join(' · ') },
    withProof && {
      label: UI.lProof[locale],
      value: (
        <ul className="spec-proof">
          {[...p.facts, ...(p.extra ?? [])].map((f) => (
            <li key={f.en}>{f[locale]}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <dl className="spec">
      {rows.filter((r): r is Row => !!r).map((r) => (
        <div className="spec-r" key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
