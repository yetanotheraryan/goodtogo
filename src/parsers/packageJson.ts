import fs from 'fs';

export interface PackageJsonRequirements {
  engines: Record<string, string>;
  name: string;
  version: string;
}

interface PackageJson {
  name?: string;
  version?: string;
  engines?: Record<string, string>;
}

// Handles
// {
//   "name": "myapp",
//   "version": "1.0.0",
//   "engines": {
//     "node": ">=18",
//     "npm": ">=9"
//   }
// }


export function parsePackageJson(filePath: string): PackageJsonRequirements {
  const content = fs.readFileSync(filePath, 'utf-8');
  const pkg = JSON.parse(content) as PackageJson;

  return {
    name: pkg.name ?? 'unknown',
    version: pkg.version ?? '0.0.0',
    engines: pkg.engines ?? {},
  };
}