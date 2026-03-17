import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const server = http.createServer((req, res) => {
  let fileName = '';

  // 1. Визначаємо назву файлу
  if (req.url === '/' || req.url === '/home') {
    fileName = 'home.html';
  } else if (req.url === '/contact') {
    fileName = 'contact.html';
  }

  if (fileName) {
    // 2. ВАЖЛИВО: '..' виходить із папки src, щоб знайти pages
    const filePath = path.join(__dirname, '..', 'pages', fileName);

    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Помилка читання файлу на сервері');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(content);
      }
    });
  } else {
    // 3. Сторінка 404
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Сторінку не знайдено');
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Сервер працює на http://localhost:${PORT}`);
});
