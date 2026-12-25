import fs from 'node:fs';
import path from 'node:path';
import express from 'express';

const isProd = process.argv.includes('--prod') || process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 5173);

async function createServer() {
  const app = express();
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  let vite;
  let prodTemplate;
  let prodRender;
  const prodHtmlCache = new Map();

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    const compression = (await import('compression')).default;
    const sirv = (await import('sirv')).default;
    app.use(compression());
    app.use(
      sirv(path.resolve('dist/client'), {
        ignores: ['_template.html', 'index.html', 'contact/index.html'],
        setHeaders(res, pathname) {
          if (pathname.startsWith('/assets/')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );

    prodTemplate = fs.readFileSync(path.resolve('dist/client/_template.html'), 'utf-8');
    ({ render: prodRender } = await import('./dist/server/entry-server.js'));
  }

  app.use('*all', async (req, res, next) => {
    const url = req.originalUrl;

    try {
      if (isProd) {
        const cacheKey = url.startsWith('/contact') ? '/contact' : '/';
        let html = prodHtmlCache.get(cacheKey);
        if (!html) {
          const { appHtml, headHtml } = prodRender(url);
          html = prodTemplate
            .replace('<!--ssr-head-->', headHtml)
            .replace('<!--ssr-outlet-->', appHtml);
          prodHtmlCache.set(cacheKey, html);
        }
        res
          .status(200)
          .set({
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=0, must-revalidate',
          })
          .end(html);
        return;
      }

      let template = fs.readFileSync(path.resolve('index.html'), 'utf-8');
      template = await vite.transformIndexHtml(url, template);
      const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');

      const { appHtml, headHtml } = render(url);
      const html = template
        .replace('<!--ssr-head-->', headHtml)
        .replace('<!--ssr-outlet-->', appHtml);

      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    } catch (err) {
      if (!isProd && vite) {
        vite.ssrFixStacktrace(err);
      }
      next(err);
    }
  });

  app.listen(port, () => {
    console.log(`Viwix Media SSR server running at http://localhost:${port}`);
  });
}

createServer();
