// Change the deployment origin here (or set SITE_URL) before publishing to a different domain.
const origin = new URL(process.env.SITE_URL || 'https://hypercurve.co/');
if (origin.protocol !== 'https:' || origin.pathname !== '/' || origin.search || origin.hash || origin.username || origin.password) {
  throw new Error('SITE_URL must be the HTTPS root of the public website.');
}
export const url = origin.href;
export const name = 'Hypercurve';
export const title = name + ' | MVP & SaaS Development Studio';
export const description = 'Launch a focused MVP in 21 days with Hypercurve. We design and build web apps, SaaS platforms, mobile apps and AI tools. Compare packages and book a free call.';
export const socialImage = {
  url: url + 'identity/share.png', width: 1200, height: 630,
  alt: 'Hypercurve: Launch your MVP in 21 days. Web, mobile and AI development.',
};
export const icons = {
  icon: [
    { url: '/identity/favicon-32.png', type: 'image/png', sizes: '32x32' },
    { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
  ],
  apple: [{ url: '/identity/apple-touch-icon.png', sizes: '180x180' }],
};
export const openGraph = {
  type: 'website', url, title, siteName: name, description, images: [socialImage],
};
export const twitter = { card: 'summary_large_image', title, description, images: [socialImage] };
export const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': url + '#studio', name, url, description,
      logo: { '@type':'ImageObject', url: url + 'identity/logo-512.png', width: 512, height: 512 },
    },
    {
      '@type': 'WebSite', '@id': url + '#website', name, url, inLanguage: 'en',
      publisher: { '@id': url + '#studio' },
    },
    {
      '@type': 'WebPage', '@id': url + '#page', name: title, url, description,
      isPartOf: { '@id': url + '#website' }, about: { '@id': url + '#studio' },
    },
    ...['Web and SaaS development', 'Mobile app development', 'AI products and automation'].map((serviceType, index) => ({
      '@type': 'Service', '@id': url + '#service-' + (index + 1), serviceType,
      name: serviceType, url: url + '#services', provider: { '@id': url + '#studio' },
    })),
  ],
};
export const schemaText = JSON.stringify(schema).replace(/</g, '\\u003c');
