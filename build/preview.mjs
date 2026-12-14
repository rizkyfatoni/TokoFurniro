/**
 * Serves the static export (out/) the way a real host would, under the basePath from next.config.ts.
 *   pnpm build && pnpm preview   →   http://localhost:4313/furniro/
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../out');
const base = '/furniro';
const port = Number(process.env.PORT ?? 4313);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.txt': 'text/plain',
};

http
  .createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
    if (!pathname.startsWith(base)) {
      res.writeHead(302, { location: base + '/' }).end();
      return;
    }
    const rel = pathname.slice(base.length) || '/';
    const candidates = [rel, rel + '.html', path.join(rel, 'index.html')];
    const file = candidates
      .map((p) => path.join(root, p))
      .find((p) => p.startsWith(root) && fs.existsSync(p) && fs.statSync(p).isFile());
    const status = file ? 200 : 404;
    const target = file ?? path.join(root, '404.html');
    res.writeHead(status, { 'content-type': types[path.extname(target)] ?? 'application/octet-stream' });
    fs.createReadStream(target).pipe(res);
  })
  .listen(port, () => console.log(`Furniro preview: http://localhost:${port}${base}/`));
