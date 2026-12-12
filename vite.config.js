import fs from 'node:fs';
import { defineConfig } from 'vite';
import { services } from './content/data.mjs';

const pages = ['', 'services', 'faq', 'shop', 'checkout', 'book-a-job', 'contact', 'projects', 'privacy', 'terms', 'refunds', ...services.map((s) => `services/${s.slug}`)];

// Lets /faq work the same as /faq/ while running locally.
const addSlash = (server) => { server.middlewares.use((req, res, next) => {
  const [path, query] = req.url.split('?');
  if (path.length > 1 && pages.includes(path.slice(1))) {
    res.writeHead(301, { Location: `${path}/${query ? `?${query}` : ''}` });
    return res.end();
  }
  next();
}); };

export default defineConfig({
  appType: 'mpa',
  server: { host: true },
  plugins: [{ name: 'add-slash', configureServer: addSlash, configurePreviewServer: addSlash }],
  build: { rollupOptions: { input: pages.map((p) => `${p ? `${p}/` : ''}index.html`) } },
});
