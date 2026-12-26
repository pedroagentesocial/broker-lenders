import type { MiddlewareHandler } from 'astro';
import { applySecurityHeaders } from './lib/securityHeaders';
import { enlacesOficiales } from './lib/enlaces';

/**
 * Redirección al dominio canónico.
 *
 * El dominio real es www.brokerlenders.com; el apex (brokerlenders.com) ya
 * redirige hacia él en Vercel. Esto cubre además cualquier otro dominio que se
 * apunte al proyecto, para que no sirva una copia completa del sitio: sería
 * contenido duplicado para Google y enlaces compartidos que no coinciden.
 *
 * Se hace aquí y no solo en el panel para que quede versionado.
 */
const CANONICAL_HOST = 'www.brokerlenders.com';

/**
 * Hosts que NO deben redirigir:
 * - localhost / 127.0.0.1 → desarrollo.
 * - *.vercel.app → preview deployments. Si redirigieran, no se podría revisar
 *   una rama antes de publicarla.
 * - github.io → el build alternativo de GitHub Pages (GH_PAGES=true).
 */
function debeRedirigir(host: string): boolean {
  if (!host) return false;
  const nombre = host.split(':')[0].toLowerCase();
  if (nombre === CANONICAL_HOST) return false;
  if (nombre === 'localhost' || nombre === '127.0.0.1' || nombre === '[::1]') return false;
  if (nombre.endsWith('.vercel.app')) return false;
  if (nombre.endsWith('.github.io')) return false;
  if (nombre.endsWith('.local') || nombre.endsWith('.test')) return false;
  return true;
}

export const onRequest: MiddlewareHandler = async (context, next) => {
  // @astrojs/vercel v9 deja que la cabecera `x-astro-path` decida qué ruta se
  // renderiza, sin comprobar nada (GHSA, "Unauthenticated Path Override").
  //
  // Medido en producción: el adaptador reescribe la ruta ANTES de llegar aquí,
  // así que este rechazo no intercepta la reescritura. Lo que sí acota el daño
  // es que casi todo el sitio se prerenderiza: la función solo conoce /api/*,
  // y apuntar la cabecera a una página estática devuelve 404 en vez de
  // servirla. Se deja el rechazo porque cubre las peticiones que sí llegan al
  // middleware y no cuesta nada: ningún cliente legítimo manda esa cabecera.
  //
  // Lo arregla de raíz subir a @astrojs/vercel v11 (rama chore/astro7).
  const req = context.request.headers;
  if (req.has('x-astro-path') || req.has('x_astro_path')) {
    return new Response('Bad Request', { status: 400 });
  }

  const url = new URL(context.request.url);

  if (debeRedirigir(url.hostname)) {
    url.protocol = 'https:';
    url.host = CANONICAL_HOST;
    // 301 permanente: traspasa la autoridad del dominio viejo al canónico.
    // Se conservan ruta y query (utm, idioma, ...).
    return context.redirect(url.toString(), 301);
  }

  // El blog es lo único que se sirve en el servidor, y respondía 200 con y sin
  // barra final. La URL canónica del sitio lleva barra, así que la otra se
  // redirige conservando la query (?lang=es, utm...). Las páginas estáticas
  // ya declaran el canonical con barra y no pasan por aquí.
  if (
    !context.isPrerendered &&
    (url.pathname === '/blog' || url.pathname.startsWith('/blog/')) &&
    !url.pathname.endsWith('/')
  ) {
    url.pathname += '/';
    return context.redirect(url.toString(), 301);
  }

  return applySecurityHeaders(await enlacesOficiales(await next(), context.url));
};
