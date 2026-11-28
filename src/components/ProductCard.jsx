import { Expand } from 'lucide-react';
import { categoryName, formatPrice, productPath, productWaLink } from '../utils/catalog.js';
import SmartImage from './SmartImage.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function ProductCard({ product: p, onOpen, index = 0 }) {
  const soldOut = p.available === false;

  const open = (e) => {
    // Permite abrir en pestaña nueva con Ctrl/Cmd + clic
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    onOpen(p);
  };

  return (
    <article className="card" style={{ '--d': `${Math.min(index, 8) * 45}ms` }}>
      <a href={productPath(p)} className="card__media" onClick={open} aria-label={`Ver detalle de ${p.name}`}>
        <SmartImage
          src={p.image}
          alt={`${p.name} — cuadro de la colección ${categoryName(p.category)}`}
          sizes="(min-width: 1100px) 340px, (min-width: 700px) 45vw, 92vw"
          eager={index < 2}
          ratio="4 / 5"
        />
        <span className="card__zoom" aria-hidden="true">
          <Expand size={16} />
        </span>
        <span className="card__badges">
          {p.featured && <span className="badge">Destacado</span>}
          {soldOut && <span className="badge badge--muted">Agotado</span>}
        </span>
      </a>

      <div className="card__body">
        <p className="card__meta">
          <span>{categoryName(p.category)}</span>
          {p.format && <span>· {p.format}</span>}
        </p>
        <h3 className="card__title">
          <a href={productPath(p)} onClick={open}>
            {p.name}
          </a>
        </h3>
        <p className="card__ref">Ref. {p.reference}</p>
        {p.description && <p className="card__desc">{p.description}</p>}

        <div className="card__foot">
          <span className={`price ${p.price ? '' : 'price--ask'}`}>{formatPrice(p.price)}</span>
          <a
            className="btn btn--wa btn--sm"
            href={productWaLink(p)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Pedir ${p.name} (${p.reference}) por WhatsApp`}
          >
            <WhatsAppIcon size={15} />
            {soldOut ? 'Consultar' : 'Cotizar'}
          </a>
        </div>
      </div>
    </article>
  );
}
