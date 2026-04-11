import fs from 'fs';
import path from 'path';

const ANCHORS = ['package.json', '.git', 'docker-compose.yml'];

const CONFIG_FILES = [
  'docker-compose.yml',
  'docker-compose.yaml',
  '.env.example',
  '.env.sample',
  'package.json',
  'Dockerfile',
  'Makefile',
] as const;

type ConfigFile = typeof CONFIG_FILES[number];

export interface ProjectManifest {
    root: string;
    files: Partial<Record<ConfigFile, string>>
}


// /home/aryan/my-app   ← no anchor, go up
// /home/aryan          ← no anchor, go up
// /home                ← no anchor, go up
// /                    ← dirname("/") === "/", stop → return original cwd

function findRoot(cwd: string): string {
  let dir = cwd;
  while (true) {
    const hasAnchor = ANCHORS.some(a => fs.existsSync(path.join(dir, a)));
    if (hasAnchor) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return cwd; // hit filesystem root, fall back
    dir = parent;
  }
}



export function detect(cwd: string = process.cwd()): ProjectManifest {
  const root = findRoot(cwd);
  const files: ProjectManifest['files'] = {};

  for (const file of CONFIG_FILES) {
    const abs = path.join(root, file);
    if (fs.existsSync(abs)) {
      files[file] = abs;
    }
  }

  return { root, files };
}