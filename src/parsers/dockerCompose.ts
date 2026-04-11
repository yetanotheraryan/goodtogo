import fs from 'fs';
import yaml from 'js-yaml';

export interface DockerComposeRequirements {
  ports: number[];
  services: string[];
}

interface ComposeService {
  ports?: string[];
}

interface ComposeFile {
  services?: Record<string, ComposeService>;
}


export function parseDockerCompose(filePath: string): DockerComposeRequirements {
  const content = fs.readFileSync(filePath, 'utf-8');
  const compose = yaml.load(content) as ComposeFile;

  const services = Object.keys(compose?.services ?? {});
  const ports: number[] = [];

  for (const service of Object.values(compose?.services ?? {})) {
    for (const portMapping of service.ports ?? []) {
      // port mappings look like "5432:5432" or "3000:3000/tcp"
      // we want the HOST port (left side)
      const hostPort = portMapping.split(':')[0].split('/')[0];
      const parsed = parseInt(hostPort, 10);
      if (!isNaN(parsed)) ports.push(parsed);
    }
  }

  return { services, ports };
}