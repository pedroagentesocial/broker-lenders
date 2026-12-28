/**
 * Pasa al español los avisos de error de las calculadoras. Los formularios los arman
 * en inglés (`Home price is required`); si no hay traducción, el aviso sale igual.
 */
const CAMPOS: Record<string, string> = {
  'Home price': 'el precio de la casa',
  'Down payment': 'el pago inicial',
  'Loan term': 'el plazo del préstamo',
  'Interest rate': 'la tasa de interés',
  'Property tax': 'el impuesto a la propiedad',
  'Home insurance': 'el seguro de vivienda',
  'ZIP code': 'el código postal',
  'Current mortgage balance': 'el saldo actual de la hipoteca',
  'Current monthly payment': 'el pago mensual actual',
  'Current home value': 'el valor actual de la vivienda',
  'Credit profile': 'el perfil de crédito',
  'Years left on your loan': 'los años que quedan de tu préstamo',
};

const FIJOS: Record<string, string> = {
  'Please enter a valid 5-digit ZIP code': 'Escribe un código postal válido de 5 dígitos',
  'Please enter a valid mortgage balance': 'Escribe un saldo de hipoteca válido',
  'Please enter a valid monthly payment': 'Escribe un pago mensual válido',
  'Please enter a valid home value': 'Escribe un valor de vivienda válido',
  'Please select your credit profile': 'Selecciona tu perfil de crédito',
  'Mortgage balance must be less than home value': 'El saldo de la hipoteca debe ser menor que el valor de la vivienda',
};

const REGLAS: [RegExp, (campo: string) => string][] = [
  [/^(.+) is required$/, (c) => `${c.startsWith('los ') ? 'Faltan' : 'Falta'} ${c}`],
  [/^Please select (.+)$/, (c) => `Selecciona ${c}`],
  [/^(.+) must be greater than \$0$/, (c) => `Revisa ${c}: debe ser mayor que $0`],
  [/^(.+) must be between 0\.1% and 50%$/, (c) => `Revisa ${c}: debe estar entre 0.1% y 50%`],
  [/^(.+) must be between 1 and 50 years$/, (c) => `Revisa ${c}: deben ser entre 1 y 50`],
];

export function avisoEnIdioma(mensaje: string): string {
  const lang = new URLSearchParams(window.location.search).get('lang') || document.documentElement.lang;
  if (lang !== 'es') return mensaje;
  if (FIJOS[mensaje]) return FIJOS[mensaje];
  for (const [patron, armar] of REGLAS) {
    const nombre = mensaje.match(patron)?.[1]?.toLowerCase();
    const campo = nombre && Object.keys(CAMPOS).find((c) => c.toLowerCase() === nombre);
    if (campo) return armar(CAMPOS[campo]);
  }
  return mensaje;
}
