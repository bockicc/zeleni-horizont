import { spawn } from 'node:child_process';

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const spawnOpts = { stdio: 'inherit', shell: process.platform === 'win32' };
const children = [
  spawn(npmCmd, ['run', 'dev:server'], spawnOpts),
  spawn(npmCmd, ['run', 'dev:client'], spawnOpts),
];

function shutdown(code = 0) {
  for (const child of children) {
    if (!child.killed) child.kill('SIGTERM');
  }
  process.exit(code);
}

for (const child of children) {
  child.on('exit', (code) => {
    if (code && code !== 0) shutdown(code);
  });
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
