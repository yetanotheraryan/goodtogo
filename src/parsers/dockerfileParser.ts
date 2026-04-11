import fs from 'fs';

export interface DockerfileRequirements {
  runtimes: { name: string; version: string }[];
}

const RUNTIME_PATTERNS: Record<string, RegExp> = {
  node:   /^FROM\s+node:(\d+[\d.]*)/i,
  golang: /^FROM\s+golang:(\d+[\d.]*)/i,
  python: /^FROM\s+python:(\d+[\d.]*)/i,
  java:   /^FROM\s+openjdk:(\d+[\d.]*)/i,
};


// Handles
// FROM node:20-alpine        # → { name: 'node', version: '20' }
// FROM golang:1.21           # → { name: 'golang', version: '1.21' }
// FROM python:3.11-slim      # → { name: 'python', version: '3.11' }
// FROM openjdk:17            # → { name: 'java', version: '17' }
// # comments skipped
// FROM node:20 AS builder    # → { name: 'node', version: '20' } (multi-stage fine)

export function parseDockerfile(filePath: string): DockerfileRequirements {
  const content = fs.readFileSync(filePath, 'utf-8');
  const runtimes: DockerfileRequirements['runtimes'] = [];

  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    for (const [name, pattern] of Object.entries(RUNTIME_PATTERNS)) {
      const match = trimmed.match(pattern);
      if (match) {
        runtimes.push({ name, version: match[1] });
      }
    }
  }

  return { runtimes };
}