import fs from 'fs';
import path from 'path';

export interface EnvRequirements {
  requiredVars: string[];
}

// # .env.example
// DATABASE_URL=postgres://localhost/mydb   # → "DATABASE_URL"
// JWT_SECRET=                              # → "JWT_SECRET" (empty value, still required)
// # this is a comment                      # → skipped
// PORT=3000                                # → "PORT"
//                                          # → skipped (blank line)
// REDIS_URL=redis://localhost:6379    

export function parseEnvExample(filePath: string): EnvRequirements {
  const content = fs.readFileSync(filePath, 'utf-8');
  const requiredVars: string[] = [];

  for (const line of content.split('\n')) {
    const trimmed = line.trim();

    // skip empty lines and comments
    if (!trimmed || trimmed.startsWith('#')) continue;

    // grab just the key, ignore the value
    const key = trimmed.split('=')[0].trim();
    if (key) requiredVars.push(key);
  }

  return { requiredVars };
}


export function loadEnv(root: string): Record<string, string> {
  const envPath = path.join(root, '.env');
  if (!fs.existsSync(envPath)) return {};

  const content = fs.readFileSync(envPath, 'utf-8');
  const vars: Record<string, string> = {};

  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    vars[key.trim()] = rest.join('=').trim();
  }

  return vars;
}
