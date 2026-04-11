import { CheckResult } from '../types.js';

export function jsonReport(results: CheckResult[]): void {
  const passed  = results.filter(r => r.status === 'pass').length;
  const failed  = results.filter(r => r.status === 'fail').length;
  const warned  = results.filter(r => r.status === 'warn').length;

  console.log(JSON.stringify({
    summary: { passed, failed, warned },
    results,
  }, null, 2));
}