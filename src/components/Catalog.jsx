import { useMemo } from 'react';
import { Search, X, SearchX } from 'lucide-react';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import { categoryBySlug, customWaLink, normalize } from '../utils/catalog.js';
import ProductCard from './ProductCard.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function Catalog({ category, onCategory, query, onQuery, onOpen }) {
  const cat = categoryBySlug(category);

  const list = useMemo(() => {
    const q = normalize(query.trim());
    return products
      .filter((p) => category === 'all' || p.category === category)
      .filter((p) => {
        if (!q) return true;
        const hay = normalize(
          [p.name, p.reference, p.description, p.format, categoryBySlug(p.category)?.name].join(' ')
        );
        return q.split(/\s+/).every((w) => hay.includes(w));
      })
      .sort((a, b) => (category === 'all' ? Number(!!b.featured) - Number(!!a.featured) : 0));
  }, [category, query]);

  const chips = [{ slug: 'all', name: 'Todos' }, ...categories];

  return (
    <section id="catalogo" className="section catalog" aria-labelledby="cat-title">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Catálogo</p>
          <h2 id="cat-title" className="section__title">
            {cat ? cat.name : <>Piezas que <em>definen espacios</em></>}
          </h2>
          {cat?.description && <p className="section__lead">{cat.description}</p>}
        </div>
      </div>

      <div className="filters">
        <div className="container filters__inner">
          <div className="chips" role="toolbar" aria-label="Filtrar por categoría">
            {chips.map((c) => (
              <button
                key={c.slug}
                type="button"
                className={`chip ${category === c.slug ? 'is-active' : ''}`}
                aria-pressed={category === c.slug}
                onClick={() => onCategory(c.slug)}
              >
                {c.name}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Buscar por nombre o referencia</span>
            <input
              type="search"
              placeholder="Buscar nombre o referencia"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              enterKeyHint="search"
            />
            {query && (
              <button type="button" className="search__clear" onClick={() => onQuery('')} aria-label="Borrar búsqueda">
                <X size={16} />
              </button>
            )}
          </label>
        </div>
      </div>

      <div className="container">
        <p className="catalog__count" aria-live="polite">
          {list.length} {list.length === 1 ? 'obra' : 'obras'}
          {query.trim() && <> para “{query.trim()}”</>}
        </p>

        {cat?.custom && (
          <div className="custom-inline reveal">
            <div>
              <h3>Lo diseñamos <em>contigo</em></h3>
              <p>
                Envíanos tus fotos o la idea que tienes en mente y te enviamos una propuesta con medidas y precio.
              </p>
            </div>
            <a className="btn btn--wa" href={customWaLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} />
              Contar mi idea
            </a>
          </div>
        )}

        {list.length > 0 ? (
          <ul className="grid" role="list">
            {list.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} onOpen={onOpen} index={i} />
              </li>
            ))}
          </ul>
        ) : (
          !cat?.custom && (
            <div className="empty">
              <SearchX size={36} strokeWidth={1.4} aria-hidden="true" />
              <p>No encontramos obras con esa búsqueda.</p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  onQuery('');
                  onCategory('all');
                }}
              >
                Ver todo el catálogo
              </button>
            </div>
          )
        )}
      </div>
    </section>
  );
}
