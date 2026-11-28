import { ChevronRight, Check } from 'lucide-react';
import { config } from '../config.js';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import { customWaLink } from '../utils/catalog.js';
import SmartImage from './SmartImage.jsx';
import ProductCard from './ProductCard.jsx';
import HowTo from './HowTo.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';

const countBy = products.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), {});

export default function HomePage({ onOpenList, onOpenProduct }) {
  const h = config.home;
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* Portada */}
      <section className="hero" aria-labelledby="hero-title">
        <SmartImage src={h.image} alt="" eager sizes="100vw" className="hero__img" />
        <div className="hero__shade" aria-hidden="true" />
        <div className="container hero__content">
          <p className="hero__eyebrow">{h.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {h.title}
          </h1>
          <p className="hero__text">{h.text}</p>
          <button type="button" className="btn btn--gold btn--block" onClick={() => onOpenList('todos')}>
            Ver todos los cuadros
            <ChevronRight size={24} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Frases de confianza */}
      <ul className="container trust" aria-label="Por qué comprar con nosotros">
        {config.highlights.map((t) => (
          <li key={t}>
            <Check size={22} strokeWidth={2.6} aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>

      {/* Colecciones */}
      <section className="section container" aria-labelledby="cats-title">
        <h2 id="cats-title" className="section__title">
          ¿Qué tipo de cuadro busca?
        </h2>
        <p className="section__lead">Toque una colección para ver sus cuadros.</p>
        <ul className="cat-grid">
          {categories.map((c) => (
            <li key={c.slug}>
              <button type="button" className="cat-tile" onClick={() => onOpenList(c.slug)}>
                <SmartImage src={c.cover} alt="" sizes="(min-width: 900px) 300px, 50vw" ratio="1 / 1" className="cat-tile__img" />
                <span className="cat-tile__name">{c.name}</span>
                <span className="cat-tile__count">
                  {countBy[c.slug] ?? 0} {countBy[c.slug] === 1 ? 'cuadro' : 'cuadros'}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn--outline btn--block" onClick={() => onOpenList('todos')}>
          Ver todos los cuadros ({products.length})
        </button>
      </section>

      {/* Cómo pedir */}
      <HowTo />

      {/* Destacados */}
      {featured.length > 0 && (
        <section className="section container" aria-labelledby="feat-title">
          <h2 id="feat-title" className="section__title">
            Los más pedidos
          </h2>
          <ul className="card-list">
            {featured.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} onOpen={onOpenProduct} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Personalizados */}
      <section className="section container" aria-labelledby="custom-title">
        <div className="custom-box">
          <h2 id="custom-title" className="section__title">
            ¿Quiere un cuadro con sus fotos?
          </h2>
          <p>
            Envíenos sus fotos por WhatsApp y le hacemos un cuadro único para su casa o para regalar.
          </p>
          <a className="btn btn--wa btn--block" href={customWaLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={24} />
            Enviar mis fotos
          </a>
        </div>
      </section>
    </>
  );
}
