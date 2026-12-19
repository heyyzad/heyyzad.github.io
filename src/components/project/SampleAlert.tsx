import { SAMPLE_ALERT as A } from '@/content/samples';

/** Two alert messages as they arrive in the chat: the problem, then the all-clear. */
export function SampleAlert({ note }: { note: string }) {
  return (
    <>
      <div className="tg">
        <div className="tg-h">{A.chat}</div>
        <p className="tg-m">
          <b>{A.problem.head}</b>
          {A.problem.body}
          <small>{A.problem.time}</small>
        </p>
        <p className="tg-m ok">
          <b>{A.resolved.head}</b>
          {A.resolved.body}
          <small>{A.resolved.time}</small>
        </p>
      </div>
      <p className="tg-note">{note}</p>
    </>
  );
}
