export type Lang = 'en' | 'es';

/**
 * Resuelve el idioma en SSR con la misma prioridad que usa el cliente:
 * `?lang=` gana sobre la cookie que dejan Header/Layout, y si no hay nada, inglés.
 */
export function resolveLang(url: URL, cookies?: { get(name: string): { value: string } | undefined }): Lang {
  const fromUrl = (url.searchParams.get('lang') || '').toLowerCase();
  if (fromUrl === 'es' || fromUrl === 'en') return fromUrl;
  try {
    const fromCookie = (cookies?.get('lang')?.value || '').toLowerCase();
    if (fromCookie === 'es') return 'es';
  } catch {
    // En build estático (GH_PAGES) no hay cookies: se cae a inglés.
  }
  return 'en';
}

/** Añade `?lang=` sólo cuando hace falta, para no ensuciar las URLs en inglés. */
export function withLang(path: string, lang: Lang): string {
  return lang === 'en' ? path : `${path}?lang=${lang}`;
}

/**
 * Idioma de una página normal (no del blog) armada en el servidor.
 *
 * Solo cuenta `?lang=`: si también leyera la cookie, la misma URL podría salir
 * en dos idiomas y no se podría guardar en la caché de Vercel. A quien eligió
 * español y entra sin `?lang=`, el script de Layout le pone el parámetro y la
 * traducción del navegador hace el resto, como antes.
 *
 * Como la respuesta depende solo de la URL, se guarda una hora en la caché de
 * Vercel: la página sigue saliendo casi tan rápido como cuando era estática.
 */
export function langDePagina(astro: { url: URL; response: { headers: Headers } }): Lang {
  astro.response.headers.set('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  return (astro.url.searchParams.get('lang') || '').toLowerCase() === 'es' ? 'es' : 'en';
}
