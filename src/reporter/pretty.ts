import { CheckResult } from '../types.js';

const COLORS = {
  reset:  '\x1b[0m',
  bold:   '\x1b[1m',
  red:    '\x1b[31m',
  green:  '\x1b[32m',
  yellow: '\x1b[33m',
  gray:   '\x1b[90m',
};

const ICONS = {
  pass: '✓',
  fail: '✗',
  warn: '⚠',
};

function colorize(text: string, color: keyof typeof COLORS): string {
  return `${COLORS[color]}${text}${COLORS.reset}`;
}

function printResult(result: CheckResult): void {
  const icon  = ICONS[result.status];
  const label = result.label;
  const detail = result.detail ? colorize(` — ${result.detail}`, 'gray') : '';

  const line = result.status === 'pass'
    ? `  ${colorize(icon, 'green')} ${label}${detail}`
    : result.status === 'fail'
    ? `  ${colorize(icon, 'red')} ${label}${detail}`
    : `  ${colorize(icon, 'yellow')} ${label}${detail}`;

  console.log(line);

  if (result.fix) {
    console.log(colorize(`    → ${result.fix}`, 'gray'));
  }
}

function printSummary(results: CheckResult[]): void {
  const passed  = results.filter(r => r.status === 'pass').length;
  const failed  = results.filter(r => r.status === 'fail').length;
  const warned  = results.filter(r => r.status === 'warn').length;

  console.log('');
  console.log('  ' + [
    colorize(`${passed} passed`, 'green'),
    colorize(`${failed} failed`, 'red'),
    colorize(`${warned} warnings`, 'yellow'),
  ].join(colorize(' · ', 'gray')));
  console.log('');
}

export function prettyReport(results: CheckResult[]): void {
  console.log('');
  console.log(colorize('  goodtogo', 'bold'));
  console.log('');

  results.forEach(printResult);
  printSummary(results);
}