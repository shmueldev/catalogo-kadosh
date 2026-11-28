// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN GENERAL DEL NEGOCIO
//  Cambia aquí los datos una sola vez y se actualizan en todo el sitio.
// ─────────────────────────────────────────────────────────────

export const config = {
  // Marca
  businessName: 'Kadosh Studio',
  tagline: 'Arte personalizado que transforma espacios',
  description:
    'Kadosh Studio: cuadros decorativos premium y arte personalizado para hogares, oficinas, negocios y marcas. Envíos a toda Colombia. Cotiza por WhatsApp.',

  // Logo: null muestra el nombre como logotipo. Para usar una imagen ponla en
  // /public (ej: public/logo.png) y escribe 'logo.png'.
  logo: null,

  // WhatsApp: formato internacional, SOLO dígitos, sin "+" ni espacios.
  whatsappNumber: '573122455359',

  // Mensajes que se envían por WhatsApp.
  // Variables: {name} {reference} {category} {url} {business}
  messages: {
    product:
      'Hola {business}, me interesa el cuadro "{name}", referencia {reference}, de la colección {category}. ¿Me das más información?\n{url}',
    general: 'Hola {business}, quiero más información sobre sus cuadros.',
    custom: 'Hola {business}, quiero cotizar un diseño personalizado.',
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
  priceFallback: 'Precio a consultar',

  // URL pública del sitio, sin "/" al final. Se usa en las vistas previas al compartir.
  // En GitHub Actions se toma automáticamente de GitHub Pages (no hace falta cambiarla).
  siteUrl: 'https://kadosh-studio.pages.dev',

  // ── Portada ──
  hero: {
    eyebrow: 'Kadosh Studio — Arte premium',
    lines: ['Creamos arte', 'personalizado que'],
    accent: 'transforma espacios.',
    text: 'Diseñamos piezas únicas para hogares, oficinas, negocios y marcas que quieren destacar.',
    image: 'https://i.pinimg.com/originals/23/e3/2c/23e32ccad602734d9cbc5c1a9374a6aa.png', // enlace de la imagen
    caption: 'Sala privada — Colección Oro',
  },

  // Franja dorada superior
  ticker: ['Envíos a toda Colombia', 'Calidad premium', 'Producción personalizada', 'Arte que permanece'],

  // ── Proceso ──
  process: [
    { title: 'Diseño', text: 'Creamos o adaptamos el arte a tu espacio y tu historia.' },
    { title: 'Producción', text: 'Impresión UV sobre MDF de alta gama o aluminio Chromaluxe.' },
    { title: 'Control de calidad', text: 'Cada pieza se revisa a mano antes de salir del taller.' },
    { title: 'Empaque', text: 'Protección de esquinas y superficie, sellado premium.' },
    { title: 'Entrega', text: 'Envío asegurado a toda Colombia, guía de instalación incluida.' },
  ],

  // ── Personalizados ──
  bespoke: {
    eyebrow: 'Bespoke',
    title: 'Tu visión,',
    accent: 'nuestra maestría.',
    text: 'Convertimos tus ideas más ambiciosas en piezas exclusivas y duraderas. Envíanos tu diseño, elige material y tamaño: nosotros hacemos el resto.',
    image: 'https://i.pinimg.com/originals/29/ac/77/29ac77a70251a374e4b19bb8495df616.webp',
  },
};
