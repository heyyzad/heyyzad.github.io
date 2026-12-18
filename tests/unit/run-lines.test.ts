import { describe, expect, it } from 'vitest';
import { runLine } from '@/components/project/run-lines';

describe('runLine', () => {
  it('marks the command, the section heads and the total', () => {
    expect(runLine('$ bash tests/run-tests.sh').kind).toBe('r-cmd');
    expect(runLine('== 7. disk alert, reminder, resolved').kind).toBe('r-sec');
    expect(runLine('RESULT: 69 passed, 0 failed').kind).toBe('r-end');
    expect(runLine('41 tests, 41 passed').kind).toBe('r-end');
  });

  it('splits a passing line so its PASS or ok can stand out, keeping the indent', () => {
    expect(runLine('  PASS resolved with duration')).toEqual({ kind: 'r-ln', lead: '  ', mark: 'PASS', rest: ' resolved with duration' });
    expect(runLine('ok 3 - door event reaches the recorder')).toEqual({ kind: 'r-ln', lead: '', mark: 'ok', rest: ' 3 - door event reaches the recorder' });
  });

  it('leaves other lines whole', () => {
    expect(runLine('  waiting for the recorder')).toEqual({ kind: 'r-ln', lead: '', mark: '', rest: '  waiting for the recorder' });
    expect(runLine('okay then').mark).toBe('');
  });
});
