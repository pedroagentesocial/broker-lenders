// Textos de /contactus en inglés y español. Los usa el servidor (para mandar la
// página ya en el idioma de ?lang=) y el script del navegador (cambio sin recargar).
export const traduccionesContacto: Record<string, any> = {
  en: {
    title: 'Contact Us - Broker Lenders',
    breadcrumb: { home: 'Home', contact: 'Contact Us' },
    hero: {
      title: 'Contact Us',
      description: "We're here to help you with all your mortgage needs. Get in touch with our experienced team today.",
      cta: { callFull: 'Call (385) 308-0273', send: 'Send Message' },
      mailtoSubject: 'Contact Request from website',
      mailtoIntro: 'Hello Broker Lenders,\n\nI would like to get in touch.',
      mailtoUtm: 'UTM Attribution',
      mailtoSession: 'Session Context',
      mailtoLabels: { source: 'Source', campaign: 'Campaign', medium: 'Medium', content: 'Content', term: 'Term', landing: 'Landing Page', referrer: 'Referrer' },
    },
    contact: {
      title: 'Get in Touch',
      description: "We offer multiple ways to reach us. Choose the method that's most convenient for you.",
    },
    cards: {
      phone: { title: 'Call Us', desc: 'Speak with our mortgage experts directly', hours: 'Mon-Fri: 8AM-6PM MST' },
      email: { title: 'Email Us', desc: 'Send us your questions anytime', response: 'Response within 1 hour during business hours' },
      visit: { title: 'Visit Us', desc: 'Our office in Cottonwood Heights', hours: 'By appointment only' }
    },
    form: {
      title: 'Send Us a Message',
      description: "Fill out the form below and we'll get back to you as soon as possible.",
      labels: { firstName: 'First Name *', lastName: 'Last Name *', email: 'Email Address *', phone: 'Phone Number', subject: 'Subject *', message: 'Message *' },
      subjectOptions: {
        select: 'Select a subject',
        general: 'General Inquiry',
        mortgage: 'Mortgage Questions',
        refinance: 'Refinancing',
        rates: 'Rate Information',
        application: 'Application Status',
        support: 'Technical Support'
      },
      placeholders: { message: 'Please tell us how we can help you...' },
      submit: 'Send Message',
      validationConsent: 'Please complete required fields and accept the consent checkbox.',
      validationCaptcha: 'Complete the CAPTCHA to continue.',
      consentText: 'I confirm that I have read the <a href="/legal/privacy/" class="text-black underline hover:text-red-600">Privacy Policy</a> and agree to the <a href="/legal/terms-of-use/" class="text-black underline hover:text-red-600">Terms &amp; Conditions</a> provided by the company. By providing my phone number, I agree to receive SMS notifications and promotional messages from Broker Lenders LLC. Message &amp; data rates may apply.'
    },
    submit: { success: 'Data submitted successfully', error: 'Submission failed. Please try again.' }
  },
  es: {
    title: 'Contáctanos - Broker Lenders',
    breadcrumb: { home: 'Inicio', contact: 'Contáctanos' },
    hero: {
      title: 'Contáctanos',
      description: 'Estamos aquí para ayudarte con todas tus necesidades hipotecarias. Ponte en contacto con nuestro equipo experimentado hoy mismo.',
      cta: { callFull: 'Llamar (385) 308-0273', send: 'Enviar mensaje' },
      mailtoSubject: 'Solicitud de contacto desde el sitio web',
      mailtoIntro: 'Hola Broker Lenders,\n\nMe gustaría ponerme en contacto.',
      mailtoUtm: 'Atribución UTM',
      mailtoSession: 'Contexto de sesión',
      mailtoLabels: { source: 'Fuente', campaign: 'Campaña', medium: 'Medio', content: 'Contenido', term: 'Término', landing: 'Página de aterrizaje', referrer: 'Referente' },
    },
    contact: {
      title: 'Ponte en contacto',
      description: 'Ofrecemos múltiples formas de comunicarse con nosotros. Elige el método más conveniente para ti.'
    },
    cards: {
      phone: { title: 'Llámanos', desc: 'Habla directamente con nuestros expertos hipotecarios', hours: 'Lun-Vie: 8AM-6PM MST' },
      email: { title: 'Envíanos un correo', desc: 'Envíanos tus preguntas en cualquier momento', response: 'Respuesta en 1 hora, en horas de oficina' },
      visit: { title: 'Visítanos', desc: 'Nuestra oficina en Cottonwood Heights', hours: 'Solo con cita previa' }
    },
    form: {
      title: 'Envíanos un mensaje',
      description: 'Completa el siguiente formulario y te responderemos lo antes posible.',
      labels: { firstName: 'Nombre *', lastName: 'Apellido *', email: 'Correo electrónico *', phone: 'Teléfono', subject: 'Asunto *', message: 'Mensaje *' },
      subjectOptions: {
        select: 'Selecciona un asunto',
        general: 'Consulta general',
        mortgage: 'Preguntas sobre hipotecas',
        refinance: 'Refinanciamiento',
        rates: 'Información de tasas',
        application: 'Estado de solicitud',
        support: 'Soporte técnico'
      },
      placeholders: { message: 'Cuéntanos cómo podemos ayudarte...' },
      submit: 'Enviar mensaje',
      validationConsent: 'Completa los campos requeridos y marca la casilla de consentimiento.',
      validationCaptcha: 'Completa el CAPTCHA para continuar.',
      consentText: 'Confirmo que he leído la <a href="/legal/privacy/?lang=es" class="text-black underline hover:text-red-600">Política de Privacidad</a> y acepto los <a href="/legal/terms-of-use/?lang=es" class="text-black underline hover:text-red-600">Términos y Condiciones</a> proporcionados por la empresa. Al proporcionar mi número de teléfono, acepto recibir notificaciones SMS y mensajes promocionales de Broker Lenders LLC. Pueden aplicarse tarifas de mensajes y datos.'
    },
    submit: { success: 'Datos enviados correctamente', error: 'Error al enviar. Intenta nuevamente.' }
  }
};
