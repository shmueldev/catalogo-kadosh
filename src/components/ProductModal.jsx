import { useEffect, useRef, useState } from 'react';
import { X, Share2, Check } from 'lucide-react';
import { categoryName, formatPrice, productUrl, productWaLink } from '../utils/catalog.js';
import { config } from '../config.js';
import SmartImage from './SmartImage.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function ProductModal({ product: p, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const soldOut = p.available === false;

  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevTitle = `${config.businessName} · ${config.tagline}`;
    document.title = `${p.name} (${p.reference}) · ${config.businessName}`;
    document.body.classList.add('modal-open');
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        // Mantener el foco dentro del diálogo
        const f = dialogRef.current.querySelectorAll('a[href], button:not([disabled])');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('modal-open');
      document.title = prevTitle;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [p, onClose]);

  const share = async () => {
    const url = productUrl(p);
    try {
      if (navigator.share) {
        await navigator.share({ title: p.name, text: `${p.name} · ${config.businessName}`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* el usuario canceló */
    }
  };

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button ref={closeRef} className="icon-btn modal__close" onClick={onClose} aria-label="Cerrar">
          <X size={22} />
        </button>

        <div className="modal__media">
          <SmartImage
            src={p.image}
            alt={`${p.name} — cuadro de la colección ${categoryName(p.category)}`}
            sizes="(min-width: 900px) 60vw, 100vw"
            eager
          />
        </div>

        <div className="modal__body">
          <p className="card__meta">
            <span>{categoryName(p.category)}</span>
            {p.format && <span>· {p.format}</span>}
          </p>
          <h2 id="modal-title" className="modal__title">
            {p.name}
          </h2>
          <p className="card__ref">Referencia {p.reference}</p>
          {p.description && <p className="modal__desc">{p.description}</p>}

          <p className={`price price--lg ${p.price ? '' : 'price--ask'}`}>{formatPrice(p.price)}</p>
          {soldOut && <p className="modal__note">Este diseño está agotado, pero podemos hacerte uno similar.</p>}

          <div className="modal__actions">
            <a className="btn btn--wa btn--block" href={productWaLink(p)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={20} />
              Cotizar por WhatsApp
            </a>
            <button type="button" className="btn btn--outline btn--block" onClick={share}>
              {copied ? <Check size={18} /> : <Share2 size={18} />}
              {copied ? 'Enlace copiado' : 'Compartir'}
            </button>
          </div>
          <p className="modal__hint">Te respondemos con medidas, precio y tiempo de entrega.</p>
        </div>
      </div>
    </div>
  );
}
