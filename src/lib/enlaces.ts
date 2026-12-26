/**
 * Enlaces internos de cada página, corregidos en un solo lugar al servirla.
 *
 * - La dirección oficial lleva barra final: el menú enlazaba /rates, que
 *   también responde 200, y Google veía dos direcciones por página.
 * - La página en español enlaza a las páginas en español (`?lang=es`). El
 *   inglés vive en la dirección limpia.
 *
 * Los enlaces con `hreflang` son el selector de idioma y no se tocan.
 */
/** Los <script>, <style> y comentarios se reconocen solo para saltárselos. */
const TROZOS =
  /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<a\s(?:"[^"]*"|'[^']*'|[^'">])*>/gi;

/** Aplica `cambio` al href de cada <a> interno de una respuesta HTML. */
async function conEnlaces(response: Response, cambio: (href: string) => string): Promise<Response> {
  if (!response.body || !(response.headers.get('content-type') || '').includes('text/html')) return response;
  const html = (await response.text()).replace(TROZOS, (trozo) =>
    /^<a\s/i.test(trozo) && !/\shreflang=/i.test(trozo)
      ? trozo.replace(/(\shref=")([^"]*)"/i, (_, antes: string, href: string) => `${antes}${cambio(href)}"`)
      : trozo,
  );
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}

/** Separa ruta, query y ancla. `null` si no es una página de este sitio. */
function partir(href: string): { ruta: string; query: string; ancla: string } | null {
  const m = /^(\/(?!\/)[^?#]*)(\?[^#]*)?(#.*)?$/.exec(href);
  // Fuera la API y los archivos (.pdf, .jpg…): no tienen idioma.
  if (!m || m[1].startsWith('/api/') || /\.[a-z0-9]+$/i.test(m[1])) return null;
  return { ruta: m[1], query: m[2] || '', ancla: m[3] || '' };
}

/** La query sin `lang`, o con `lang=es`: varias páginas traen el idioma escrito a mano. */
function enIdioma(query: string, es: boolean): string {
  const resto = query.slice(1).split(/&(?:amp;)?/).filter((x) => x && !x.startsWith('lang='));
  if (es) resto.push('lang=es');
  return resto.length ? `?${resto.join('&amp;')}` : '';
}

export function enlacesOficiales(response: Response, url: URL): Promise<Response> {
  const es = (url.searchParams.get('lang') || '').toLowerCase() === 'es';
  return conEnlaces(response, (href) => {
    const p = partir(href);
    if (!p) return href;
    const ruta = p.ruta.endsWith('/') ? p.ruta : `${p.ruta}/`;
    return ruta + enIdioma(p.query, es) + p.ancla;
  });
}
