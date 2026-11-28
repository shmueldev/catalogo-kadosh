import { useMemo, useState } from 'react';
import { Search, X, ChevronRight } from 'lucide-react';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import { categoryBySlug, customWaLink, normalize } from '../utils/catalog.js';
import ProductCard from './ProductCard.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function ListPage({ cat, initialQuery = '', onOpenProduct, onOpenList }) {
  const category = categoryBySlug(cat);
  const [query, setQuery] = useState(initialQuery);

  const list = useMemo(() => {
    const q = normalize(query.trim());
    return products
      .filter((p) => cat === 'todos' || p.category === cat)
      .filter((p) => {
        if (!q) return true;
        const text = normalize([p.name, p.reference, p.description, categoryBySlug(p.category)?.name].join(' '));
        return q.split(/\s+/).every((w) => text.includes(w));
      })
      .sort((a, b) => (cat === 'todos' ? Number(!!b.featured) - Number(!!a.featured) : 0));
  }, [cat, query]);

  const others = categories.filter((c) => c.slug !== cat);

  return (
    <div className="container page">
      <h1 className="page__title">{category ? category.name : 'Todos los cuadros'}</h1>
      {category?.description && <p className="page__lead">{category.description}</p>}

      {cat === 'todos' && (
        <label className="search">
          <span className="search__label">Buscar por nombre o código</span>
          <span className="search__box">
            <Search size={24} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ejemplo: Virgen, flores, FE-001"
              enterKeyHint="search"
            />
            {query && (
              <button type="button" className="search__clear" onClick={() => setQuery('')} aria-label="Borrar búsqueda">
                <X size={22} />
              </button>
            )}
          </span>
        </label>
      )}

      {category?.custom && (
        <div className="custom-box">
          <h2 className="section__title">Lo hacemos con sus fotos</h2>
          <p>Estos son ejemplos. Envíenos sus fotos por WhatsApp y le preparamos su cuadro.</p>
          <a className="btn btn--wa btn--block" href={customWaLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={24} />
            Enviar mis fotos
          </a>
        </div>
      )}

      <p className="page__count" aria-live="polite">
        {list.length === 0
          ? 'No encontramos cuadros con esa búsqueda.'
          : `${list.length} ${list.length === 1 ? 'cuadro' : 'cuadros'}`}
      </p>

      {list.length === 0 && (
        <button type="button" className="btn btn--outline btn--block" onClick={() => setQuery('')}>
          Ver todos otra vez
        </button>
      )}

      <ul className="card-list">
        {list.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} onOpen={onOpenProduct} />
          </li>
        ))}
      </ul>

      <section className="section" aria-labelledby="others-title">
        <h2 id="others-title" className="section__title">
          Ver otras colecciones
        </h2>
        <ul className="link-list">
          {cat !== 'todos' && (
            <li>
              <button type="button" className="link-row" onClick={() => onOpenList('todos')}>
                Todos los cuadros
                <ChevronRight size={26} aria-hidden="true" />
              </button>
            </li>
          )}
          {others.map((c) => (
            <li key={c.slug}>
              <button type="button" className="link-row" onClick={() => onOpenList(c.slug)}>
                {c.name}
                <ChevronRight size={26} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
