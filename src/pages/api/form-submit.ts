import type { APIRoute } from 'astro';

export const prerender = false;

// Envío del formulario de 2 pasos (/form). Manda el lead al mismo webhook de
// GoHighLevel que /contactus (CONTACT_WEBHOOK_URL), con nombre, teléfono,
// origen y una nota con los detalles.

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const clean = (value: unknown, max = 200) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export const POST: APIRoute = async ({ request }) => {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ success: false, error: 'Invalid request.' }, 400);
  }

  // Honeypot: los bots llenan el campo oculto; se responde ok sin entregar nada.
  if (clean(data.website)) return json({ success: true });

  const name = clean(data.name, 120);
  const phone = clean(data.phone, 40);
  if (name.length < 2 || phone.replace(/\D/g, '').length < 10) {
    return json({ success: false, error: 'Missing required fields.' }, 400);
  }

  const webhookUrl = import.meta.env.CONTACT_WEBHOOK_URL as string | undefined;
  if (!webhookUrl) {
    console.error('CONTACT_WEBHOOK_URL no configurado — el lead de /form NO se entregó');
    return json({ success: false, error: 'Delivery is not configured.' }, 503);
  }

  const [firstName, ...rest] = name.split(/\s+/);
  const language = clean(data.language, 5) === 'en' ? 'en' : 'es';
  const updatesConsent = data.updatesConsent === true;
  const landingPage = clean(data.landing_page, 300);

  const details = [
    'Formulario: /form (2 pasos)',
    `Idioma: ${language === 'en' ? 'inglés' : 'español'}`,
    `Acepta recibir novedades: ${updatesConsent ? 'sí' : 'no'}`,
    landingPage ? `Página: ${landingPage}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const payload = {
    firstName,
    lastName: rest.join(' '),
    phone,
    language,
    updatesConsent: updatesConsent ? 'yes' : 'no',
    source: 'Sitio web: /form',
    details,
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`Webhook failed with status ${response.status}`);
  } catch (error) {
    console.error('form-submit webhook error', error);
    return json({ success: false, error: 'Delivery failed.' }, 502);
  }

  return json({ success: true });
};
