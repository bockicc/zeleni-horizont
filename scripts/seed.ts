import { spawnSync } from 'node:child_process';

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(npmCmd, ['run', 'db:seed', '--workspace', 'server'], {
  stdio: 'inherit',
  env: process.env,
});

process.exit(result.status ?? 1);
