import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { SEO_ROUTES, SITE_ORIGIN } from './src/data/seoRoutes.js';

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function prerenderSeoRoutes() {
  return {
    name: 'prerender-seo-routes',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;

      const template = fs.readFileSync(indexFile, 'utf8');

      for (const route of SEO_ROUTES) {
        const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
        const safeTitle = escapeAttr(route.title);
        const safeDesc = escapeAttr(route.description);

        const html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
          .replace(/<meta name="title" content="[^"]*"\s*\/?>/, `<meta name="title" content="${safeTitle}" />`)
          .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${safeDesc}" />`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonicalUrl}" />`)
          .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonicalUrl}" />`)
          .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${safeTitle}" />`)
          .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${safeDesc}" />`)
          .replace(/<meta name="twitter:url" content="[^"]*"\s*\/?>/, `<meta name="twitter:url" content="${canonicalUrl}" />`)
          .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${safeTitle}" />`)
          .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${safeDesc}" />`)
          .replace(/<h1>MakeMyAim: Turning Ambition Into Action<\/h1>/, `<h1>${route.sitelinkTitle}</h1>`)
          .replace(
            /<p>MakeMyAim Venture Capital backs ambitious[\s\S]*?<\/p>/,
            `<p>${route.description}</p>`
          );

        const routeDir = path.join(distDir, route.path.replace(/^\//, ''));
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), prerenderSeoRoutes()],
  server: {
    port: 3000,
    open: true,
  },
});
