import { CheckResult } from '../types';

export function runEnvCheck(
  requiredVars: string[],
  env: Record<string, string> = {}
): CheckResult[] {
  return requiredVars.map((key) => {
    // check loaded .env first, fall back to process.env
    const value = env[key] 
    // ?? process.env[key]; // not for now no point in reading from process.env since this will be running before the application is started.

    if (value === undefined) {
      return {
        label: key,
        status: 'fail',
        detail: 'not set in .env or environment',
        fix: `Add ${key}=... to your .env file`,
      };
    }

    if (value.trim() === '') {
      return {
        label: key,
        status: 'warn',
        detail: 'set but empty',
        fix: `Set a value for ${key} in your .env file`,
      };
    }

    return { label: key, status: 'pass' };
  });
}