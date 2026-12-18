// How a line of a recorded test run is shown: the command and section heads
// muted, the total stressed, and a leading PASS or ok picked out.

export type RunLine = { kind: 'r-cmd' | 'r-sec' | 'r-end' | 'r-ln'; lead: string; mark: string; rest: string };

export function runLine(line: string): RunLine {
  if (line.startsWith('$ ')) return { kind: 'r-cmd', lead: '', mark: '', rest: line };
  if (line.startsWith('==')) return { kind: 'r-sec', lead: '', mark: '', rest: line };
  if (/^(RESULT|\d+ tests)/.test(line)) return { kind: 'r-end', lead: '', mark: '', rest: line };
  const m = /^(\s*)(ok|PASS)\b(.*)$/.exec(line);
  return m ? { kind: 'r-ln', lead: m[1], mark: m[2], rest: m[3] } : { kind: 'r-ln', lead: '', mark: '', rest: line };
}
