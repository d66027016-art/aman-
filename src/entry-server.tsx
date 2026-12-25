import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App, normalizePath } from './App';
import { renderHeadTags } from './seo/head';

export function render(url: string) {
  const pathname = normalizePath(url);
  const appHtml = renderToString(
    <StrictMode>
      <App pathname={pathname} />
    </StrictMode>
  );
  const headHtml = renderHeadTags(pathname);

  return { appHtml, headHtml };
}
