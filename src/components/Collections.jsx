import { ArrowUpRight } from 'lucide-react';
import { categories } from '../data/categories.js';
import { products } from '../data/products.js';
import SmartImage from './SmartImage.jsx';
import { config } from '../config.js';

export default function Collections({ active, onSelect }) {
  const counts = products.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), {});

  return (
    <section id="colecciones" className="section collections" aria-labelledby="col-title">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Colecciones</p>
          <h2 id="col-title" className="section__title">Explora el universo <em>{config.businessName.split(' ')[0]}</em></h2>
        </div>
      </div>

      <ul className="collections__track" role="list">
        {categories.map((c, i) => {
          const count = counts[c.slug] ?? 0;
          return (
            <li key={c.slug} className="reveal" style={{ '--d': `${i * 60}ms` }}>
              <button
                type="button"
                className={`col-card ${active === c.slug ? 'is-active' : ''}`}
                onClick={() => onSelect(c.slug)}
                aria-pressed={active === c.slug}
              >
                <SmartImage src={c.cover} alt="" sizes="(min-width: 900px) 280px, 62vw" className="col-card__img" />
                <span className="col-card__shade" aria-hidden="true" />
                <span className="col-card__body">
                  <span className="col-card__name">{c.name}</span>
                  <span className="col-card__meta">
                    {c.custom ? 'A tu medida' : `${count} ${count === 1 ? 'obra' : 'obras'}`}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
