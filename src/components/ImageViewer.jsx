import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { pinSize } from '../utils/images.js';

// Foto en pantalla completa. Se puede ampliar con dos dedos (zoom normal del celular).
export default function ImageViewer({ src, alt, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    document.body.classList.add('no-scroll');
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={alt}>
      <button ref={closeRef} type="button" className="viewer__close" onClick={onClose}>
        <X size={26} strokeWidth={2.4} aria-hidden="true" />
        Cerrar
      </button>
      <div className="viewer__stage" onClick={onClose}>
        <img src={pinSize(src, 1200)} alt={alt} referrerPolicy="no-referrer" onClick={(e) => e.stopPropagation()} />
      </div>
    </div>
  );
}
