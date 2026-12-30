// Called after the Vite client build. Emit the React page as HTML before hydration.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

const out = resolve('node_modules/.hc-render');
try {
  await build({
    publicDir:false, logLevel:'error',
    build: {
      ssr: 'src/LandingPage.jsx', outDir: out, emptyOutDir: true,
      rollupOptions:{output:{entryFileNames:'page.mjs'}},
    }
  });
  const { default: Page } = await import(pathToFileURL(join(out, 'page.mjs')).href);
  const content = renderToString(React.createElement(Page));
  const template = await readFile('dist/index.html', 'utf-8');
  const root = '<div id="root"></div>';
  if (!template.includes(root) || !content.includes('<h1')) throw new Error('The landing page was not rendered');
  await writeFile('dist/index.html', template.replace(root, () => '<div id="root">' + content + '</div>'));
  console.log('Rendered the landing page into index.html.');
} finally {
  await rm(out, {recursive:true,force:true});
}
