import { execSync } from 'child_process';
import { CheckResult } from '../types.js';

interface RuntimeRequirement {
  name: string;
  required: string; // e.g. ">=18", "1.21", "3.11"
}

function getInstalledVersion(runtime: string): string | null {
  const commands: Record<string, string> = {
    node:   'node -v',
    npm:    'npm -v',
    golang: 'go version',
    python: 'python --version',
    java:   'java -version',
  };

  const cmd = commands[runtime];
  if (!cmd) return null;

  try {
    const output = execSync(cmd, { stdio: 'pipe' }).toString().trim();
    const match = output.match(/(\d+)\.(\d+)\.?(\d*)/);
    return match ? match[0] : null;
  } catch {
    return null; // runtime not installed
  }
}

function extractMajor(version: string): number {
  const match = version.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

function satisfies(installed: string, required: string): boolean {
  const installedMajor = extractMajor(installed);
  const requiredMajor = extractMajor(required);

  if (required.startsWith('>=')) return installedMajor >= requiredMajor;
  if (required.startsWith('^'))  return installedMajor === requiredMajor;
  if (required.startsWith('>'))  return installedMajor > requiredMajor;

  // exact or plain version like "18" or "1.21"
  return installedMajor >= requiredMajor;
}

export function runRuntimeCheck(requirements: RuntimeRequirement[]): CheckResult[] {
  return requirements.map(({ name, required }): CheckResult => {
    const installed = getInstalledVersion(name);

    if (!installed) {
      return {
        label: `${name} runtime`,
        status: 'fail',
        detail: `${name} is not installed`,
        fix: `Install ${name} — required: ${required}`,
      };
    }

    if (!satisfies(installed, required)) {
      return {
        label: `${name} runtime`,
        status: 'fail',
        detail: `installed ${installed}, required ${required}`,
        fix: `Upgrade ${name} to ${required}`,
      };
    }

    return {
      label: `${name} runtime`,
      status: 'pass',
      detail: `${installed} satisfies ${required}`,
    };
  });
}