// Servidor estático para os testes de navegador: serve o build web e devolve index.html
// para as rotas do app (ex.: /cadastro/dados), como o Expo faz em produção.
const http = require('http');
const fs = require('fs');
const path = require('path');

const raiz = path.resolve(process.argv[2] || 'e2e-build');
const porta = Number(process.env.PORTA_E2E || 8787);

const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

http.createServer((req, res) => {
  const caminho = decodeURIComponent(req.url.split('?')[0]);
  let arquivo = path.join(raiz, caminho);
  // Não sai da pasta do build.
  if (!arquivo.startsWith(raiz)) arquivo = path.join(raiz, 'index.html');
  if (!fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
    arquivo = path.join(raiz, 'index.html');
  }
  res.writeHead(200, { 'Content-Type': tipos[path.extname(arquivo)] || 'application/octet-stream' });
  fs.createReadStream(arquivo).pipe(res);
}).listen(porta, () => console.log(`Servindo ${raiz} em http://localhost:${porta}`));
