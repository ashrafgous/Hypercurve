import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { url, title, description, name, socialImage, icons, schemaText } from './src/seo.mjs';

function metadata() {
  const meta = (key, content) => ({
    tag: 'meta', attrs: { [key.startsWith('og:') ? 'property' : 'name']: key, content: String(content) },
  });
  const link = (rel, href, extra = {}) => ({ tag: 'link', attrs: { rel, href, ...extra } });
  return {
    name: 'studio-seo',
    transformIndexHtml() {
      return [
        {tag: 'title', children: title.replaceAll('&', '&amp;')},
        meta('description',description),
        link('canonical',url),
        ...icons.icon.map(({url: href, ...attrs}) => link('icon',href,attrs)),
        link('apple-touch-icon',icons.apple[0].url,{ sizes: '180x180' }),
        meta('og:type','website'), meta('og:site_name',name), meta('og:url',url),
        meta('og:title',title), meta('og:description',description),
        meta('og:image',socialImage.url), meta('og:image:type','image/png'),
        meta('og:image:width',socialImage.width), meta('og:image:height',socialImage.height),
        meta('og:image:alt',socialImage.alt),
        meta('twitter:card','summary_large_image'), meta('twitter:title',title),
        meta('twitter:description',description), meta('twitter:image',socialImage.url),
        meta('twitter:image:alt',socialImage.alt),
        { tag: 'script', attrs: { type:'application/ld+json' }, children: schemaText },
      ];
    },
    generateBundle(_options, _bundle, isWrite) {
      if (this.environment?.config.build.ssr || !isWrite) return;
      this.emitFile({type:'asset', fileName:'robots.txt', source:'User-agent: *\nAllow: /\n\nSitemap: ' + url + 'sitemap.xml\n'});
      this.emitFile({type:'asset', fileName:'sitemap.xml', source:
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>' + url + '</loc></url>\n</urlset>\n'});
    }
  };
}
export default defineConfig({ plugins: [react(), metadata()] });
