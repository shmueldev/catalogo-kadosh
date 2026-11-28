// ─────────────────────────────────────────────────────────────
//  CATEGORÍAS DEL CATÁLOGO
//  - slug: identificador (se usa en los productos y en la URL ?c=)
//  - name: nombre visible
//  - refPrefix: prefijo sugerido para las referencias (FLO-001…)
//  - cover: enlace de la imagen de portada (Pinterest u otra URL)
//  - custom: true → muestra la invitación a pedir un diseño personalizado
//  El orden de esta lista es el orden en que se muestran.
// ─────────────────────────────────────────────────────────────

export const categories = [
  {
    slug: 'personalizados',
    name: 'Personalizados',
    refPrefix: 'PER',
    description: 'Tu foto o tu idea convertida en cuadro.',
    cover: 'https://i.pinimg.com/originals/4f/fb/6f/4ffb6f0d95011b83b65c334c6d559e04.jpg',
    custom: true,
  },
  {
    slug: 'familia',
    name: 'Familia',
    refPrefix: 'FAM',
    description: 'Momentos en familia y en pareja que merecen estar en la pared.',
    cover: 'https://i.pinimg.com/originals/87/70/33/877033f04d5960cddef85dcfc2b9f8b0.jpg',
  },
  {
    slug: 'flores',
    name: 'Flores',
    refPrefix: 'FLO',
    description: 'Botánicos cálidos para sala y comedor.',
    cover: 'https://i.pinimg.com/originals/72/c8/07/72c807fd0468b494b9e428a4ab160314.jpg',
  },
  {
    slug: 'elegancia',
    name: 'Elegancia',
    refPrefix: 'ELE',
    description: 'Detalles en dorado y tonos profundos.',
    cover: 'https://i.pinimg.com/originals/12/80/2c/12802c40965e680e56d65c2d9871251b.jpg',
  },
  {
    slug: 'fe',
    name: 'Fe',
    refPrefix: 'FE',
    description: 'Mensajes de fe y esperanza.',
    cover: 'https://i.pinimg.com/originals/39/63/79/3963794d96f7c4231081fdcb0244b272.jpg',
  },
  {
    slug: 'etnico-fauna',
    name: 'Étnico y fauna',
    refPrefix: 'ETN',
    description: 'Raíces, color y naturaleza salvaje.',
    cover: 'https://i.pinimg.com/originals/9e/7e/a1/9e7ea115d442885f820fc566faef52d8.jpg',
  },
  {
    slug: 'moderno',
    name: 'Moderno y oficina',
    refPrefix: 'MOD',
    description: 'Frases de motivación, ciudades, música y diseños modernos.',
    cover: 'https://i.pinimg.com/originals/e6/af/3d/e6af3d33a848d73da69f1ba206fc1133.jpg',
  },
];
