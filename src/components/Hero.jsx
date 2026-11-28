import { config } from '../config.js';
import { customWaLink } from '../utils/catalog.js';
import SmartImage from './SmartImage.jsx';

export default function Hero() {
  const h = config.hero;
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <SmartImage src={h.image} alt="" eager sizes="100vw" className="hero__bg" />
      <div className="hero__shade" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow eyebrow--line">{h.eyebrow}</p>
        <h1 id="hero-title" className="hero__title">
          {h.lines.map((l) => (
            <span key={l} className="hero__line">
              {l}
            </span>
          ))}
          {h.accent && (
            <span className="hero__line">
              <em>{h.accent}</em>
            </span>
          )}
        </h1>
        <span className="hero__rule" aria-hidden="true" />
        <p className="hero__text">{h.text}</p>
        <div className="hero__ctas">
          <a href="#catalogo" className="btn btn--gold">
            Explorar colección
          </a>
          <a href={customWaLink()} className="btn btn--outline-light" target="_blank" rel="noopener noreferrer">
            Personalizar diseño
          </a>
        </div>
      </div>

      {h.caption && (
        <p className="hero__caption" aria-hidden="true">
          {h.caption}
        </p>
      )}
    </section>
  );
}
