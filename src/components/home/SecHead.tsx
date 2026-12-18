import { pad2 } from '@/lib/format';

/** A section's big heading with its count beside it; the title rises into place. */
export function SecHead({ title, count }: { title: string; count: number }) {
  return (
    <header className="sec-h">
      <h2>
        <span className="rise">
          <span>{title}</span>
        </span>
      </h2>
      <span className="sec-n">{pad2(count)}</span>
    </header>
  );
}
