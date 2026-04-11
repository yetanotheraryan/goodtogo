import net from 'net';
import { CheckResult } from '../types.js';

function isPortFree(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = net.createServer();

    server.once('error', () => resolve(false)); // port is occupied
    server.once('listening', () => {
      server.close(() => resolve(true)); // port is free
    });

    server.listen(port, '127.0.0.1');
  });
}

export async function runPortCheck(ports: number[]): Promise<CheckResult[]> {
  const results = await Promise.all(
    ports.map(async (port): Promise<CheckResult> => {
      const free = await isPortFree(port);

      if (free) {
        return {
          label: `port ${port}`,
          status: 'pass',
          detail: 'nothing is listening on this port',
        };
    }
    
    return {
        label: `port ${port}`,
        status: 'fail',
        detail: 'port is occupied',
        fix: `Something is already running on port ${port}, stop it first`,
      };
    })
  );

  return results;
}