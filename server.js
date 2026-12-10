const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8090;
const ROOT = path.join(__dirname);
const CONTENT = path.join(ROOT, 'content');
const UPLOADS = path.join(ROOT, 'images', 'uploads');

const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.otf': 'font/otf',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.ico': 'image/x-icon'
};

// ── CMS API (local editing) ─────────────────────────────────────────
// Drafts live in content/draft.json; Publish writes content/site.json
// and content/site.js (what the public pages load).
function readBody(req, limit, cb) {
  const chunks = []; let size = 0;
  req.on('data', c => { size += c.length; if (size > limit) { req.destroy(); return; } chunks.push(c); });
  req.on('end', () => cb(Buffer.concat(chunks)));
}
function send(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}
function readJson(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return null; }
}
function api(req, res, urlPath, query) {
  const draftFile = path.join(CONTENT, 'draft.json');
  const siteFile = path.join(CONTENT, 'site.json');

  if (urlPath === '/api/draft' && req.method === 'GET') {
    const d = readJson(draftFile) || readJson(siteFile) || {};
    return send(res, 200, d);
  }
  if (urlPath === '/api/published' && req.method === 'GET') {
    return send(res, 200, readJson(siteFile) || {});
  }
  if (urlPath === '/api/draft' && req.method === 'PUT') {
    return readBody(req, 20e6, buf => {
      let data;
      try { data = JSON.parse(buf.toString('utf8')); } catch (e) { return send(res, 400, { error: 'Bad JSON' }); }
      fs.writeFileSync(draftFile, JSON.stringify(data, null, 2));
      send(res, 200, { ok: true });
    });
  }
  if (urlPath === '/api/publish' && req.method === 'POST') {
    const d = readJson(draftFile);
    if (!d) return send(res, 200, { ok: true, unchanged: true });
    fs.writeFileSync(siteFile, JSON.stringify(d, null, 2));
    fs.writeFileSync(path.join(CONTENT, 'site.js'), 'window.SITE = ' + JSON.stringify(d) + ';\n');
    return send(res, 200, { ok: true });
  }
  if (urlPath === '/api/discard' && req.method === 'POST') {
    try { fs.unlinkSync(draftFile); } catch (e) {}
    return send(res, 200, { ok: true });
  }
  if (urlPath === '/api/upload' && req.method === 'POST') {
    const raw = String(query.get('name') || 'file');
    const ext = (path.extname(raw).toLowerCase().match(/^\.(png|jpe?g|gif|webp|mp4|webm|mov)$/) || [''])[0];
    if (!ext) return send(res, 400, { error: 'Unsupported file type' });
    const base = path.basename(raw, path.extname(raw)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'file';
    const name = base + '-' + Date.now().toString(36) + ext;
    return readBody(req, 300e6, buf => {
      fs.mkdirSync(UPLOADS, { recursive: true });
      fs.writeFileSync(path.join(UPLOADS, name), buf);
      send(res, 200, { src: 'images/uploads/' + name });
    });
  }
  send(res, 404, { error: 'Not found' });
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let urlPath = decodeURIComponent(url.pathname);
  if (urlPath.startsWith('/api/')) return api(req, res, urlPath, url.searchParams);
  if (urlPath === '/') urlPath = '/index.html';
  if (urlPath === '/admin') urlPath = '/admin.html';
  // Pretty project URLs: /p/flaus → project.html (slug read client-side)
  if (/^\/p\/[^/]+\/?$/.test(urlPath)) urlPath = '/project.html';
  const filePath = path.join(ROOT, urlPath);
  if (!filePath.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  const ext = path.extname(filePath).toLowerCase();
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const headers = { 'Content-Type': mime[ext] || 'application/octet-stream' };
    headers['Cache-Control'] = urlPath.startsWith('/content/') ? 'no-store' : 'no-cache'; // local editing: always serve the latest files
    res.writeHead(200, headers);
    res.end(data);
  });
}).listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
