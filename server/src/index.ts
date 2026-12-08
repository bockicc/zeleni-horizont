import { createApp } from './app.js';
import { env } from './config/env.js';
import { closeDb } from './config/db.js';
import { ensureUploadDir } from './config/upload.js';

ensureUploadDir();

const app = createApp();
const server = app.listen(env.port, () => {
  console.log(`Zeleni Horizont API listening on http://localhost:${env.port} (${env.nodeEnv})`);
});

async function shutdown(signal: string) {
  console.log(`\n${signal} received. Shutting down...`);
  server.close(async () => {
    await closeDb();
    process.exit(0);
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
