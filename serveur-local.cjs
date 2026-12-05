const http = require('node:http');
const fs = require('node:fs/promises');
const {join, resolve, sep, extname} = require('node:path');
const {spawn} = require('node:child_process');
const {pipeline} = require('node:stream/promises');
const root = resolve(__dirname);
const port = Number(process.env.ENIGM_PORT || 8765);
const prefix = (process.env.ENIGM_PREFIX || '').replace(/\/$/, '');
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.webmanifest':'application/manifest+json', '.json':'application/json', '.png':'image/png', '.webp':'image/webp',
  '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.mjs':'text/javascript; charset=utf-8', '.woff2':'font/woff2', '.svg':'image/svg+xml', '.mp4':'video/mp4', '.ogg':'audio/ogg', '.wav':'audio/wav',
  '.txt':'text/plain; charset=utf-8', '.mp3':'audio/mpeg', '.glb':'model/gltf-binary',
};
const server = http.createServer(async (req, res) => {
  let file;
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (!path.startsWith(prefix + '/')) { res.writeHead(404).end(); return; }
    path = path.slice(prefix.length);
    if (path.endsWith('/')) path += 'index.html';
    const target = resolve(join(root, path));
    const type = types[extname(target).toLowerCase()];
    if (!target.startsWith(root + sep) || !type) { res.writeHead(404).end(); return; }
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405).end(); return; }
    file = await fs.open(target,'r');
    const {size} = await file.stat();
    const headers = {'Content-Type':type, 'Cache-Control':'no-cache', 'Accept-Ranges':'bytes'};
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    let start = 0, end = size - 1, code = 200;
    if (range && (range[1] || range[2])) {
      start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      if (range[1] && range[2]) end = Math.min(end, Number(range[2]));
      if (start > end) { res.writeHead(416, {'Content-Range':'bytes */' + size}).end(); return; }
      code = 206;
      headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
    }
    res.writeHead(code, {...headers,'Content-Length':Math.max(0,end - start + 1)});
    if (req.method === 'HEAD' || !size) res.end();
    else await pipeline(file.createReadStream({start,end,autoClose:false}),res);
  } catch (error) {
    if (!res.headersSent) res.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
    else res.destroy();
  } finally { await file?.close().catch(() => {}); }
});
server.listen(port,'127.0.0.1',() => {
  const url = 'http://127.0.0.1:' + port + prefix + '/';
  console.log('ENIGM : ' + url + '  (Ctrl+C pour arrêter)');
  if (process.argv.includes('--ouvrir') && process.platform === 'win32') {
    spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true,stdio:'ignore'}).on('error',console.error);
  }
});
