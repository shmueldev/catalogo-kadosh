import { useState } from 'react';
import { ZoomIn, Share2, Check, ChevronRight } from 'lucide-react';
import { products } from '../data/products.js';
import { categoryName, formatPrice, productPath, productUrl, productWaLink } from '../utils/catalog.js';
import { config } from '../config.js';
import SmartImage from './SmartImage.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import ImageViewer from './ImageViewer.jsx';

export default function ProductPage({ product: p, onOpenProduct, onOpenList }) {
  const [zoom, setZoom] = useState(false);
  const [copied, setCopied] = useState(false);
  const soldOut = p.available === false;
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);

  const share = async () => {
    const url = productUrl(p);
    try {
      if (navigator.share) {
        await navigator.share({ title: p.name, text: `Mira este cuadro de ${config.businessName}`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* canceló */
    }
  };

  return (
    <div className="container page product">
      <button type="button" className="product__img" onClick={() => setZoom(true)} aria-label="Ver la foto en pantalla completa">
        <SmartImage src={p.image} alt={`Cuadro ${p.name}`} sizes="(min-width: 900px) 55vw, 100vw" eager />
        <span className="product__zoom">
          <ZoomIn size={22} aria-hidden="true" />
          Toque para ampliar
        </span>
      </button>

      <div className="product__info">
        <p className="card__cat">{categoryName(p.category)}</p>
        <h1 className="page__title">{p.name}</h1>
        <p className="card__code card__code--lg">
          Código: <strong>{p.reference}</strong>
          {p.format && <> · {p.format}</>}
        </p>
        {p.description && <p className="product__desc">{p.description}</p>}
        <p className={`price price--lg ${p.price ? '' : 'price--ask'}`}>{formatPrice(p.price)}</p>
        {soldOut && <p className="note">Este diseño está agotado, pero le podemos hacer uno parecido.</p>}

        <div className="product__actions">
          <a className="btn btn--wa btn--block btn--xl" href={productWaLink(p)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={28} />
            Pedir por WhatsApp
          </a>
          <button type="button" className="btn btn--outline btn--block" onClick={share}>
            {copied ? <Check size={22} /> : <Share2 size={22} />}
            {copied ? 'Enlace copiado' : 'Enviar a un familiar'}
          </button>
        </div>
        <p className="hint">Al tocar el botón verde se abre WhatsApp con un mensaje listo. Solo tiene que enviarlo.</p>
      </div>

      {related.length > 0 && (
        <section className="section product__related" aria-labelledby="rel-title">
          <h2 id="rel-title" className="section__title">
            Más cuadros de {categoryName(p.category)}
          </h2>
          <ul className="mini-grid">
            {related.map((r) => (
              <li key={r.id}>
                <a
                  href={productPath(r)}
                  className="mini"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProduct(r);
                  }}
                >
                  <SmartImage src={r.image} alt="" sizes="50vw" ratio="1 / 1" />
                  <span className="mini__name">{r.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn--outline btn--block" onClick={() => onOpenList(p.category)}>
            Ver todos de {categoryName(p.category)}
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </section>
      )}

      {zoom && <ImageViewer src={p.image} alt={`Cuadro ${p.name}`} onClose={() => setZoom(false)} />}
    </div>
  );
}
