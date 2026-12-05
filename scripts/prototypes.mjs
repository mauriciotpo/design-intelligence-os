// Builds every feature prototype into a static site and optionally serves it.
//   node scripts/prototypes.mjs build [out]        → out/<feature>/index.html + assets, out/index.html
//   node scripts/prototypes.mjs serve [port]       → builds into dist/ and serves http://localhost:<port>
// Each feature opts in with features/<slug>/prototype/page.mjs exporting render() and an optional assets/ folder.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const types = {'.html': 'text/html; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8'};

export async function build(out = join(root, 'dist')) {
  rmSync(out, {recursive: true, force: true});
  mkdirSync(out, {recursive: true});
  const features = existsSync(join(root, 'features')) ? readdirSync(join(root, 'features')).filter(slug =>
    existsSync(join(root, 'features', slug, 'prototype', 'page.mjs'))) : [];
  const built = [];
  for (const slug of features) {
    const folder = join(root, 'features', slug, 'prototype');
    const {render} = await import(pathToFileURL(join(folder, 'page.mjs')));
    mkdirSync(join(out, slug), {recursive: true});
    writeFileSync(join(out, slug, 'index.html'), render());
    if (existsSync(join(folder, 'assets'))) cpSync(join(folder, 'assets'), join(out, slug, 'assets'), {recursive: true});
    built.push(slug);
  }
  writeFileSync(join(out, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Design Intelligence OS prototypes</title><body style="font:16px/1.5 system-ui;max-width:640px;margin:48px auto;padding:0 16px">
<h1>Prototypes</h1><p>Synthetic prototypes for review. Not production code.</p><ul>${built.map(slug => `<li><a href="${slug}/">${slug}</a></li>`).join('')}</ul></body></html>`);
  return {out, features: built};
}

export function serve(folder, port = 4173) {
  const base = resolve(folder) + sep;
  const server = createServer((request, response) => {
    let path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let file = normalize(join(base, path));
    if (!file.startsWith(base) && file + sep !== base) { response.writeHead(403).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!path.endsWith('/')) { response.writeHead(301, {Location: path + '/'}).end(); return; }
      file = join(file, 'index.html');
    }
    if (!existsSync(file)) { response.writeHead(404, {'Content-Type': 'text/plain'}).end('Not found'); return; }
    response.writeHead(200, {'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store'});
    response.end(readFileSync(file));
  });
  return new Promise(done => server.listen(port, '127.0.0.1', () => done(server)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, argument] = process.argv.slice(2);
  if (command === 'build') {
    const result = await build(argument ? resolve(argument) : undefined);
    console.log(`Built ${result.features.join(', ') || 'no prototypes'} into ${result.out}`);
  } else if (command === 'serve') {
    const {out, features} = await build();
    const server = await serve(out, Number(argument) || 4173);
    const {port} = server.address();
    console.log(`Serving ${features.length} prototype(s) from ${out}`);
    for (const slug of features) console.log(`  http://localhost:${port}/${slug}/`);
  } else {
    console.error('Use: node scripts/prototypes.mjs build [out] | serve [port]');
    process.exitCode = 1;
  }
}
