// Utilidades de imágenes compartidas por la app y los scripts de build.
//
// Las imágenes se cargan directamente desde Pinterest (i.pinimg.com).
// Pinterest guarda cada imagen en varios tamaños con la misma ruta:
//   https://i.pinimg.com/236x/aa/bb/cc/<id>.jpg
//   https://i.pinimg.com/474x/...   https://i.pinimg.com/736x/...
//   https://i.pinimg.com/1200x/...  https://i.pinimg.com/originals/...<ext original>
// Por eso basta con pegar cualquier enlace de la imagen: el sitio elige el tamaño adecuado.

const PIN_RE = /^https?:\/\/i\.pinimg\.com\/[^/]+\/([0-9a-f]{2}\/[0-9a-f]{2}\/[0-9a-f]{2}\/[0-9a-f]+)\.\w+/i;

export const PIN_SIZES = [474, 736, 1200];

export const isPinterest = (url) => PIN_RE.test(String(url ?? ''));

/** Devuelve la versión de Pinterest del tamaño pedido (474, 736 o 1200). */
export const pinSize = (url, size) => {
  const m = String(url ?? '').match(PIN_RE);
  return m ? `https://i.pinimg.com/${size}x/${m[1]}.jpg` : url;
};

/** URL absoluta de la imagen para compartir (Open Graph). */
export const shareImage = (url, siteUrl) => {
  if (isPinterest(url)) return pinSize(url, 1200);
  if (/^https?:\/\//i.test(url)) return url;
  return `${siteUrl}/${String(url).replace(/^\//, '')}`;
};
