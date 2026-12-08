import { createServer, request as httpRequest } from 'node:http';
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const distDir = resolve(__dirname, '../dist');
const routes = ['/', '/katalog', '/usluge', '/o-nama', '/kontakt', '/politika-privatnosti', '/uslovi-koriscenja'];

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function findBrowser() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
    'C:\\Program Files (x86)\\BraveSoftware\\Brave-Browser\\Application\\brave.exe',
    `${process.env.LOCALAPPDATA || ''}\\BraveSoftware\\Brave-Browser\\Application\\brave.exe`,
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return null;
}

function startServer(apiTarget = 'http://127.0.0.1:4000') {
  const server = createServer((req, res) => {
    const rawUrl = req.url || '/';
    const urlPath = decodeURIComponent(rawUrl.split('?')[0]);

    // Proxy API requests to backend during prerender so pages can render real data.
    if (urlPath.startsWith('/api')) {
      const target = new URL(apiTarget);
      const proxyReq = httpRequest({
        hostname: target.hostname,
        port: target.port,
        path: rawUrl,
        method: req.method,
        headers: { ...req.headers, host: target.host },
      }, (proxyRes) => {
        res.writeHead(proxyRes.statusCode || 500, proxyRes.headers);
        proxyRes.pipe(res);
      });
      proxyReq.on('error', () => { res.writeHead(502); res.end('API proxy error'); });
      req.pipe(proxyReq);
      return;
    }

    let filePath = join(distDir, urlPath);
    if (!existsSync(filePath) || extname(filePath) === '') {
      const direct = join(distDir, urlPath, 'index.html');
      filePath = existsSync(direct) ? direct : join(distDir, 'index.html');
    }
    try {
      const data = readFileSync(filePath);
      res.writeHead(200, { 'Content-Type': mime[extname(filePath).toLowerCase()] || 'application/octet-stream' });
      res.end(data);
    } catch {
      res.writeHead(404); res.end('Not found');
    }
  });
  return new Promise((resolvePromise) => server.listen(0, '127.0.0.1', () => resolvePromise(server)));
}

async function run() {
  if (!existsSync(distDir)) throw new Error('dist/ not found. Run vite build first.');
  const browserPath = findBrowser();
  if (!browserPath) {
    console.warn('Prerender skipped: no supported browser found. Set PUPPETEER_EXECUTABLE_PATH to enable prerendering.');
    return;
  }
  const server = await startServer();
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  console.log(`Prerender server: ${base}`);
  console.log(`Using browser: ${browserPath}`);

  const browser = await puppeteer.launch({
    executablePath: browserPath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    for (const route of routes) {
      const url = `${base}${route}`;
      console.log(`Prerendering ${route} ...`);
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 }).catch(() => page.goto(url, { waitUntil: 'load', timeout: 30000 }));
      // Allow react-helmet-async and app render to settle
      await new Promise((r) => setTimeout(r, 1500));
      const html = await page.content();
      const outDir = route === '/' ? distDir : join(distDir, route);
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, 'index.html'), html, 'utf8');
    }
    // SPA fallback for direct loads of non-prerendered routes (e.g. /katalog/:slug)
    const fallback = readFileSync(join(distDir, 'index.html'), 'utf8');
    writeFileSync(join(distDir, '404.html'), fallback, 'utf8');
    console.log('Wrote SPA fallback: 404.html');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => { console.error(err); process.exit(1); });
