// Serves out/ the way GitHub Pages will: under the base path, index.html for
// folders, 404.html for anything missing. usage: node scripts/serve-out.mjs <port> [dir]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';

const port = Number(process.argv[2] ?? 4173);
const root = path.resolve(process.argv[3] ?? 'out');
const base = process.env.BASE_PATH ?? '/portfolio';
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};

function resolve(urlPath) {
  if (base && !urlPath.startsWith(base + '/') && urlPath !== base) return null;
  const rel = decodeURIComponent(urlPath.slice(base.length)) || '/';
  const file = path.join(root, rel);
  if (!file.startsWith(root)) return null;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    const index = path.join(file, 'index.html');
    return fs.existsSync(index) ? index : null;
  }
  return fs.existsSync(file) ? file : null;
}

http
  .createServer((req, res) => {
    const urlPath = new URL(req.url ?? '/', 'http://x').pathname;
    // GitHub Pages adds the slash to folder addresses with a redirect.
    if (!urlPath.endsWith('/') && !path.extname(urlPath) && resolve(urlPath + '/')) {
      res.writeHead(301, { location: urlPath + '/' }).end();
      return;
    }
    const file = resolve(urlPath);
    const status = file ? 200 : 404;
    const body = file ?? path.join(root, '404.html');
    const type = TYPES[path.extname(body)] ?? 'application/octet-stream';
    // Like GitHub Pages: text is sent gzipped when the browser accepts it (pictures are compressed already).
    if (/^(text|application\/(json|xml)|image\/svg)/.test(type) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')) {
      res.writeHead(status, { 'content-type': type, 'content-encoding': 'gzip', vary: 'Accept-Encoding' });
      fs.createReadStream(body).pipe(zlib.createGzip()).pipe(res);
      return;
    }
    res.writeHead(status, { 'content-type': type });
    fs.createReadStream(body).pipe(res);
  })
  .listen(port, () => console.log(`serving ${root} at http://localhost:${port}${base}/`));
