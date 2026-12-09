// Genera l'HTML statico di ogni pagina dopo la build, così Google, Bing e le anteprime
// di WhatsApp/Facebook leggono subito testo, title, description, canonical e Open Graph.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const { render, routes } = await import(pathToFileURL(ssrEntry).href);

for (const url of routes) {
    const { html, head } = render(url);
    const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
    const file = url === '/' ? 'index.html' : `${url.slice(1)}.html`;
    fs.writeFileSync(path.join(dist, file), page);
    console.log(`Prerendered ${url} -> ${file}`);
}

// Pagina 404: nessun contenuto pre-renderizzato, non indicizzabile.
const notFound = template
    .replace('<!--app-head-->', '<title>Pagina non trovata | L.M. Impianti</title>\n    <meta name="robots" content="noindex" />')
    .replace('<!--app-html-->', '');
fs.writeFileSync(path.join(dist, '404.html'), notFound);
console.log('Generated 404.html');

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
