// Serve only the offline gallery and the WebP files listed in its catalog.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {spawn} = require('node:child_process');
const {createHash} = require('node:crypto');

const host = '127.0.0.1';
const root = fs.realpathSync(path.resolve(__dirname, '../examples'));
const page = path.join(root, 'gallery.html');
const identity = createHash('sha256').update(root).digest('hex').slice(0, 16);
const url = port => 'http://' + host + ':' + port + '/';
const ports = [43741, 43742, 43743, 43744, 43745];

function readCatalog() {
  const html = fs.readFileSync(page, 'utf8');
  const data = html.match(/<script id="catalog" type="application\/json">([\s\S]*?)<\/script>/);
  if (!data) throw new Error('Gallery catalog missing');
  const images = new Map();
  for (const style of JSON.parse(data[1])) {
    for (const sample of style.examples) {
      const name = sample.path;
      if (!/^[a-z0-9_-]+\/[a-z0-9_.-]+\.webp$/i.test(name)) throw new Error('Invalid preview: ' + name);
      images.set('/' + name, path.join(root, name));
    }
  }
  if (!images.size) throw new Error('No gallery previews');
  return {html, images};
}

function serve(port) {
  let gallery = readCatalog();
  const server = http.createServer((req, res) => {
    if (req.headers.host !== host + ':' + port) return res.writeHead(403).end();
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end();
    const route = req.url.split('?')[0];
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    if (route === '/' || route === '/gallery.html') {
      try {
        gallery = readCatalog();
      } catch {
        return res.writeHead(503).end();
      }
      idle.refresh();
      return res.writeHead(200, {'Content-Type':'text/html; charset=utf-8', 'X-Style-Gallery': identity}).end(gallery.html);
    }
    const file = gallery.images.get(route);
    if (!file) return res.writeHead(404).end();
    idle.refresh();
    fs.readFile(file, (err, data) => {
      if (err) return res.writeHead(404).end();
      res.writeHead(200, {'Content-Type':'image/webp'}).end(data);
    });
  });
  const idle = setTimeout(() => server.close(), 2 * 60 * 60 * 1000);
  idle.unref();
  server.on('error', () => process.exit(1));
  server.listen(port, host);
}

function probe(port) {
  return new Promise(resolve => {
    const req = http.get(url(port), res => {
      res.resume();
      resolve(res.statusCode === 200 && res.headers['x-style-gallery'] === identity);
    });
    req.setTimeout(1200, () => req.destroy());
    req.on('error', () => resolve(false));
  });
}

async function launch() {
  readCatalog();
  for (const port of ports) {
    if (await probe(port)) return console.log(url(port));
    const child = spawn(process.execPath, [__filename, '--serve', String(port)], {
      detached:true, windowsHide:true, stdio:'ignore',
    });
    child.unref();
    for (let attempt = 0; attempt < 20; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 100));
      if (await probe(port)) return console.log(url(port));
      if (child.exitCode !== null) break;
    }
  }
  throw new Error('Could not start the local gallery. Open examples/gallery.html in a browser.');
}

if (process.argv[2] === '--serve') serve(Number(process.argv[3]));
else launch().catch(err => {console.error(err.message); process.exitCode = 1;});
