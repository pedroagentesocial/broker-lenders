import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../lib/blog';

// @astrojs/sitemap sólo enumera páginas prerenderizadas, y el blog es SSR
// (se publica por fecha). Por eso lleva su propio sitemap, referenciado con una
// segunda línea `Sitemap:` en public/robots.txt.
export const prerender = false;

const SITE_URL = 'https://www.brokerlenders.com';

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Cada URL se declara en inglés y, si existe la traducción, también en español
 * (la misma ruta con `?lang=es`) como entrada propia: Google pide que cada
 * idioma tenga su `<url>` con el mismo juego de alternates.
 */
function urlEntry(path: string, lastmod: string, priority: string, changefreq: string, conEs: boolean) {
  const en = `${SITE_URL}${path}`;
  const es = `${en}?lang=es`;
  const alternates = conEs
    ? `
    <xhtml:link rel="alternate" hreflang="en-US" href="${escape(en)}" />
    <xhtml:link rel="alternate" hreflang="es-US" href="${escape(es)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(en)}" />`
    : '';
  const entry = (loc: string) => `  <url>
    <loc>${escape(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${alternates}
  </url>`;
  return conEs ? `${entry(en)}\n${entry(es)}` : entry(en);
}

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts('en');
  const conEspanol = new Set((await getPublishedPosts('es')).map((post) => post.slug));
  const newest = posts[0]?.publishDate ?? new Date();

  const entries = [
    urlEntry('/blog/', newest.toISOString(), '0.8', 'weekly', true),
    ...posts.map((post) =>
      urlEntry(
        `/blog/${post.slug}/`,
        (post.entry.data.updatedDate ?? post.publishDate).toISOString(),
        '0.7',
        'monthly',
        conEspanol.has(post.slug),
      ),
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      // Un artículo entra por fecha, así que el sitemap no puede cachearse mucho.
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  });
};
