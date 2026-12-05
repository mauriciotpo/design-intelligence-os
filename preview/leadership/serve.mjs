import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const prefix = '/preview/leadership/';
const moduleType = 'text/javascript; charset=utf-8';
const jsonType = 'application/json; charset=utf-8';
const files = new Map([
  [prefix, ['./index.html', 'text/html; charset=utf-8']],
  [prefix + 'index.html', ['./index.html', 'text/html; charset=utf-8']],
  [prefix + 'styles.css', ['./styles.css', 'text/css; charset=utf-8']],
  [prefix + 'app.mjs', ['./app.mjs', moduleType]],
  ['/src/leadership.mjs', ['../../src/leadership.mjs', moduleType]],
  ['/src/feature-record.mjs', ['../../src/feature-record.mjs', moduleType]],
  ['/src/leadership-fixture.mjs', ['../../src/leadership-fixture.mjs', moduleType]],
  ...['fy27-q3-v1', 'fy27-q4-v1', 'vehicle-availability-v1'].map(id => {
    const path = `/source-of-truth/leadership/${id}.json`;
    return [path, [`../..${path}`, jsonType]];
  }),
]);

const port = Number(process.argv[2] ?? 4173);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  console.error('Use a port number from 0 to 65535.');
  process.exit(1);
}

const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self'; connect-src 'self'; style-src 'self' 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'");
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let url;
  try {
    url = new URL(req.url, 'http://127.0.0.1');
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (url.pathname === '/' || url.pathname === prefix.slice(0, -1)) {
    res.writeHead(302, { Location: prefix + url.search }).end();
    return;
  }
  const file = files.get(url.pathname);
  if (!file) {
    res.writeHead(404).end();
    return;
  }
  try {
    const bytes = await readFile(new URL(file[0], import.meta.url));
    res.writeHead(200, { 'Content-Type': file[1], 'Content-Length': bytes.length });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch (error) {
    res.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});

server.on('error', error => {
  console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => {
  console.log(`Leadership preview at http://127.0.0.1:${server.address().port}${prefix}`);
});
