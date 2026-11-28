// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN GENERAL DEL NEGOCIO
//  Cambia aquí los datos una sola vez y se actualizan en todo el sitio.
// ─────────────────────────────────────────────────────────────

export const config = {
  // Marca
  businessName: 'Kadosh Studio',
  tagline: 'Arte personalizado que transforma espacios',
  description:
    'Kadosh Studio: cuadros decorativos para su hogar. Elija su cuadro y pídalo por WhatsApp. Envíos a toda Colombia.',

  // Logo: null muestra el nombre como logotipo. Para usar una imagen ponla en
  // /public (ej: public/logo.png) y escribe 'logo.png'.
  logo: null,

  // WhatsApp: formato internacional, SOLO dígitos, sin "+" ni espacios.
  whatsappNumber: '573122455359',

  // Teléfono para el botón "Llamar" (mismo formato). null = no mostrar el botón.
  phone: '573122455359',

  // Mensajes que se envían por WhatsApp.
  // Variables: {name} {reference} {category} {url} {business}
  messages: {
    product:
      'Hola {business}, me interesa el cuadro "{name}" (código {reference}). ¿Me puede dar el precio y los tamaños?\n{url}',
    general: 'Hola {business}, quiero información sobre sus cuadros.',
    custom: 'Hola {business}, quiero un cuadro personalizado con mis fotos.',
  },

  // Redes y contacto
  instagram: 'kadosh.studio.design', // solo el usuario, sin @
  city: 'Hecho en Colombia',
  shipping: 'Envíos a toda Colombia',
  hours: null, // ej: 'Lunes a sábado · 8:00 a. m. – 7:00 p. m.'
  email: null,

  // Precios
  currency: 'COP',
  locale: 'es-CO',
  priceFallback: 'Pregunte el precio por WhatsApp',

  // URL pública del sitio, sin "/" al final. Se usa en las vistas previas al compartir.
  // En GitHub Actions se toma automáticamente de GitHub Pages (no hace falta cambiarla).
  siteUrl: 'https://kadosh-studio.pages.dev',

  // ── Página de inicio ──
  home: {
    eyebrow: 'Kadosh Studio',
    title: 'Cuadros decorativos para su hogar',
    text: 'Mire los diseños, elija el que más le guste y pídalo por WhatsApp. Le ayudamos con el tamaño y el precio.',
    image: 'https://i.pinimg.com/originals/23/e3/2c/23e32ccad602734d9cbc5c1a9374a6aa.png',
  },

  // Pasos de "¿Cómo pedir?"
  howTo: [
    'Mire los cuadros y elija el que le guste.',
    'Toque el botón verde «Pedir por WhatsApp».',
    'Le respondemos con el precio, el tamaño y el envío.',
  ],

  // Frases de confianza
  highlights: ['Envíos a toda Colombia', 'Hechos a su medida', 'Atención personal por WhatsApp'],
};
