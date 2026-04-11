import { parseArgs } from 'util';
import { detect } from './detect.js';
import { parseEnvExample, loadEnv } from './parsers/env';
import { runEnvCheck } from './checks/env.js';
import { parseDockerCompose } from './parsers/dockerCompose.js';
import { runPortCheck } from './checks/ports.js';
import { parsePackageJson } from './parsers/packageJson.js';
import { parseDockerfile } from './parsers/dockerfileParser.js';
import { runRuntimeCheck } from './checks/runtime.js';
import { prettyReport } from './reporter/pretty.js';
import { jsonReport } from './reporter/json.js';

const { values } = parseArgs({
  options: {
    json: { type: 'boolean', short: 'j' },
    ci: { type: 'boolean' },
    verbose: { type: 'boolean', short: 'v' },
    version: { type: 'boolean', short: 'V' },
    help: { type: 'boolean', short: 'h' },
  },
  strict: false,
});

if (values.version) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { version } = require('../package.json') as { version: string };
  console.log(version);
  process.exit(0);
}

if (values.help) {
  console.log(`
goodtogo — dev environment readiness checker

Usage: goodtogo [options]

Options:
  -j, --json     Output results as JSON
  --ci           Exit 1 on any failure (for CI pipelines)
  -v, --verbose  Show extra detail
  -V, --version  Print version
  -h, --help     Show this help
  `);
  process.exit(0);
}

async function main() {
  const manifest = detect();

  if (values.verbose) {
    console.log(`project root: ${manifest.root}`);
    console.log(`found: ${Object.keys(manifest.files).join(', ')}`);
  }

  // TODO: run checks
  console.log('goodtogo: scanning project...');

  const results = [];
  const env = loadEnv(manifest.root); // load .env from project root

  if (manifest.files['.env.example']) {
    const { requiredVars } = parseEnvExample(manifest.files['.env.example']);
    results.push(...runEnvCheck(requiredVars, env));
  }

  if (manifest.files['docker-compose.yml']) {
    const { ports } = parseDockerCompose(manifest.files['docker-compose.yml']);
    const portResults = await runPortCheck(ports);
    results.push(...portResults);
  }

  const runtimeRequirements = [];

  if (manifest.files['package.json']) {
    const { engines } = parsePackageJson(manifest.files['package.json']);
    for (const [name, required] of Object.entries(engines)) {
      runtimeRequirements.push({ name, required });
    }
  }

  if (manifest.files['Dockerfile']) {
    const { runtimes } = parseDockerfile(manifest.files['Dockerfile']);
    for (const { name, version } of runtimes) {
      // avoid duplicates if both package.json and Dockerfile mention node
      const alreadyAdded = runtimeRequirements.some(r => r.name === name);
      if (!alreadyAdded) runtimeRequirements.push({ name, required: version });
    }
  }

  if (runtimeRequirements.length > 0) {
    results.push(...runRuntimeCheck(runtimeRequirements));
  }

  if (values.json) {
    jsonReport(results);
  } else {
    prettyReport(results);
  }

  // --ci exit code
  if (values.ci) {
    const hasFailed = results.some(r => r.status === 'fail');
    process.exit(hasFailed ? 1 : 0);
  }
}

main();