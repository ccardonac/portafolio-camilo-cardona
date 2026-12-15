import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { person, renderPages } from '../.build/entry-server.js';

const output = new URL('../dist/', import.meta.url);
const rawSiteUrl = process.env.SITE_URL;
const siteUrl = rawSiteUrl ? new URL(rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`) : undefined;
if (siteUrl && (siteUrl.protocol !== 'https:' || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password)) {
  throw new Error('SITE_URL debe ser una URL HTTPS de publicación, sin consulta, fragmento ni credenciales.');
}

const hosting = {
  portfolioRepository: process.env.PORTFOLIO_REPOSITORY,
  ...(process.env.SITE_HOST === 'github-pages' && {
    host: 'GitHub Pages',
    hostPrivacyUrl: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    hostLogging: 'GitHub Pages registra y almacena la dirección IP de visitantes con fines de seguridad.',
  }),
};

const pages = renderPages(hosting);
const template = await readFile(new URL('index.html', output), 'utf8');
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function metadata(page, base) {
  const canonical = siteUrl && new URL(page.slug ? `${page.slug}/` : '', siteUrl).href;
  const visiblePage = canonical && !page.noindex;
  const schema = visiblePage && JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: canonical,
    name: page.title,
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteUrl.href}#camilo-cardona-calvo`,
      name: person.name,
      url: siteUrl.href,
      sameAs: [person.linkedin, person.github],
      jobTitle: 'Tecnólogo en Química Aplicada a la Industria',
      knowsAbout: ['Análisis fisicoquímico', 'Control de calidad', 'Desarrollo de software', 'Redes neuronales'],
    },
  }).replace(/</g, '\\u003c');
  const profileSchema = schema && ['', 'quimica-industrial', 'ingenieria-software'].includes(page.slug) ? schema : '';
  const hash = profileSchema ? ` 'sha256-${createHash('sha256').update(profileSchema).digest('base64')}'` : '';
  const csp = `default-src 'none'; script-src 'self'${hash}; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'`;
  const socialImage = siteUrl && new URL('media/estructura-social.jpg', siteUrl).href;

  return [
    `<meta http-equiv="Content-Security-Policy" content="${escape(csp)}">`,
    '<meta name="referrer" content="strict-origin-when-cross-origin">',
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}">`,
    `<link rel="icon" href="${base}media/icono.png" type="image/png" sizes="64x64">`,
    `<script src="${base}theme.js"></script>`,
    !visiblePage && '<meta name="robots" content="noindex,nofollow">',
    visiblePage && `<link rel="canonical" href="${escape(canonical)}">`,
    visiblePage && `<meta property="og:type" content="${page.slug ? 'website' : 'profile'}">`,
    visiblePage && '<meta property="og:locale" content="es_CO">',
    visiblePage && `<meta property="og:site_name" content="${escape(person.name)}">`,
    visiblePage && `<meta property="og:title" content="${escape(page.title)}">`,
    visiblePage && `<meta property="og:description" content="${escape(page.description)}">`,
    visiblePage && `<meta property="og:url" content="${escape(canonical)}">`,
    visiblePage && `<meta property="og:image" content="${escape(socialImage)}">`,
    visiblePage && '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    visiblePage && '<meta property="og:image:alt" content="Estructura molecular de esferas de vidrio conectadas">',
    visiblePage && '<meta name="twitter:card" content="summary_large_image">',
    visiblePage && `<meta name="twitter:title" content="${escape(page.title)}">`,
    visiblePage && `<meta name="twitter:description" content="${escape(page.description)}">`,
    visiblePage && `<meta name="twitter:image" content="${escape(socialImage)}">`,
    profileSchema && `<script type="application/ld+json">${profileSchema}</script>`,
  ].filter(Boolean).join('\n    ');
}

for (const page of pages) {
  const is404 = page.slug === '404';
  const base = is404 ? siteUrl?.pathname ?? '/' : page.slug ? '../' : './';
  const directory = new URL(page.slug && !is404 ? `${page.slug}/` : '', output);
  const markup = is404 ? page.markup.replaceAll('href="../', `href="${base}`) : page.markup;
  const html = template
    .replaceAll(/(["'])\.\/assets\//g, `$1${base}assets/`)
    .replace('<!--page-head-->', () => metadata(page, base))
    .replace('<!--page-content-->', () => markup);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL(is404 ? '404.html' : 'index.html', directory), html);
}

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
if (siteUrl) {
  const sitemapEntries = pages.filter(page => !page.noindex).map(page => `  <url><loc>${escape(new URL(page.slug ? `${page.slug}/` : '', siteUrl).href)}</loc></url>`);
  await writeFile(new URL('sitemap.xml', output), `${sitemap}${sitemapEntries.join('\n')}\n</urlset>\n`);
}
await writeFile(new URL('robots.txt', output), `User-agent: *\nDisallow: ${siteUrl ? '' : '/'}\n${siteUrl ? `Sitemap: ${new URL('sitemap.xml', siteUrl).href}\n` : ''}`);
await writeFile(new URL('.nojekyll', output), '');
console.log(`Se generaron ${pages.length} páginas en dist/.`);
