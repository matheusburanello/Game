const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const GAME_FILE = path.join(ROOT, 'versions/v16.0/ultima-trincheira-v16.0.html');
const PORT = Number(process.env.PORT || 4173);

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }

  if (pathname === '/') pathname = '/versions/v16.0/ultima-trincheira-v16.0.html';
  const filePath = path.resolve(ROOT, '.' + pathname);

  if (!filePath.startsWith(ROOT + path.sep) || filePath !== GAME_FILE) {
    res.writeHead(404).end('Not found');
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404).end('Game file not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(data);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`A Última Trincheira disponível em http://127.0.0.1:${PORT}`);
});
