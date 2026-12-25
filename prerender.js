import fs from 'node:fs';
import path from 'node:path';
import { render } from './dist/server/entry-server.js';

const distClientDir = path.resolve('dist/client');
const template = fs.readFileSync(path.join(distClientDir, 'index.html'), 'utf-8');
fs.writeFileSync(path.join(distClientDir, '_template.html'), template, 'utf-8');

const routes = [
  { url: '/', outFile: path.join(distClientDir, 'index.html') },
  { url: '/contact', outFile: path.join(distClientDir, 'contact', 'index.html') },
];

for (const route of routes) {
  const { appHtml, headHtml } = render(route.url);
  const html = template
    .replace('<!--ssr-head-->', headHtml)
    .replace('<!--ssr-outlet-->', appHtml);

  fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
  fs.writeFileSync(route.outFile, html, 'utf-8');
  console.log(`Pre-rendered ${route.url} -> ${path.relative(process.cwd(), route.outFile)}`);
}
