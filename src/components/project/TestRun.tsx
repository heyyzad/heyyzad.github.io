import { runLine } from './run-lines';

/** A recorded run of the project's own test suite, as it printed. */
export function TestRun({ lines, note }: { lines: string[]; note: string }) {
  return (
    <>
      <pre className="run-l">
        {lines.map((l, k) => {
          const r = runLine(l);
          return (
            <span className={r.kind} key={k}>
              {r.lead}
              {r.mark && <b>{r.mark}</b>}
              {r.rest}
            </span>
          );
        })}
      </pre>
      <p className="run-note">{note}</p>
    </>
  );
}
