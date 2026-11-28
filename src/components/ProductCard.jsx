import { categoryName, formatPrice, productPath, productWaLink } from '../utils/catalog.js';
import SmartImage from './SmartImage.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';

// Tarjeta grande: foto, nombre, código, descripción completa y dos botones claros.
export default function ProductCard({ product: p, onOpen }) {
  const soldOut = p.available === false;
  const open = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    onOpen(p);
  };

  return (
    <article className="card">
      <a href={productPath(p)} onClick={open} className="card__img" aria-label={`Ver ${p.name} en grande`}>
        <SmartImage
          src={p.image}
          alt={`Cuadro ${p.name}`}
          sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw"
          ratio="4 / 5"
        />
        {soldOut && <span className="tag">Agotado</span>}
      </a>
      <div className="card__body">
        <p className="card__cat">{categoryName(p.category)}</p>
        <h3 className="card__title">{p.name}</h3>
        <p className="card__code">
          Código: <strong>{p.reference}</strong>
          {p.format && <> · {p.format}</>}
        </p>
        {p.description && <p className="card__desc">{p.description}</p>}
        <p className={`price ${p.price ? '' : 'price--ask'}`}>{formatPrice(p.price)}</p>
        <div className="card__actions">
          <a className="btn btn--wa btn--block" href={productWaLink(p)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={24} />
            Pedir por WhatsApp
          </a>
          <a className="btn btn--outline btn--block" href={productPath(p)} onClick={open}>
            Ver más grande
          </a>
        </div>
      </div>
    </article>
  );
}
