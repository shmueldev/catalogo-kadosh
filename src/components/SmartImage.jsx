import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { asset } from '../utils/catalog.js';
import { isPinterest, pinSize, PIN_SIZES } from '../utils/images.js';

/**
 * Imagen con carga diferida y respaldo si falla.
 * - Enlace de Pinterest: usa automáticamente el tamaño justo (474, 736 o 1200 px).
 * - Otra URL (https://...): se usa tal cual.
 * - Ruta local ('logo.png'): se busca en /public.
 */
export default function SmartImage({ src, alt, sizes = '100vw', eager = false, className = '', ratio }) {
  const [failed, setFailed] = useState(false);
  const style = ratio ? { aspectRatio: ratio } : undefined;

  if (!src || failed) {
    return (
      <div className={`smart-img smart-img--missing ${className}`} style={style} role="img" aria-label={alt}>
        <ImageOff size={28} strokeWidth={1.5} aria-hidden="true" />
        <span>Imagen no disponible</span>
      </div>
    );
  }

  const imgProps = isPinterest(src)
    ? {
        src: pinSize(src, 736),
        srcSet: PIN_SIZES.map((w) => `${pinSize(src, w)} ${w}w`).join(', '),
        sizes,
      }
    : { src: /^https?:\/\//i.test(src) ? src : asset(src) };

  return (
    <div className={`smart-img ${className}`} style={style}>
      <img
        {...imgProps}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
      />
    </div>
  );
}
