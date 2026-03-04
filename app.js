import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Налаштування шляхів для ES-модулів
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer((req, res) => {
  let filePath = '';

  // Логіка переходів (маршрутизація)
  if (req.url === '/' || req.url === '/home') {
    filePath = path.join(__dirname, 'pages', 'home.html');
  } else if (req.url === '/contact') {
    filePath = path.join(__dirname, 'pages', 'contact.html');
  } else {
    // Якщо сторінки немає — 404
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>404 Сторінку не знайдено</h1>');
    return;
  }

  // Читання файлу та відправка відповіді
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Помилка сервера');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(content);
    }
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});
