import { config } from '../config.js';
import { customWaLink, instagramUrl } from '../utils/catalog.js';
import SmartImage from './SmartImage.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function CustomOrder() {
  const b = config.bespoke;
  const ig = instagramUrl();
  return (
    <section id="personalizados" className="bespoke" aria-labelledby="custom-title">
      {b.image && <SmartImage src={b.image} alt="" sizes="100vw" className="bespoke__bg" />}
      <div className="bespoke__shade" aria-hidden="true" />
      <div className="container bespoke__inner reveal">
        <p className="eyebrow eyebrow--line">{b.eyebrow}</p>
        <h2 id="custom-title" className="section__title bespoke__title">
          {b.title} <em>{b.accent}</em>
        </h2>
        <p className="bespoke__text">{b.text}</p>
        <div className="hero__ctas">
          <a className="btn btn--gold" href={customWaLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={16} />
            Iniciar proyecto
          </a>
          {ig && (
            <a className="btn btn--outline-light" href={ig} target="_blank" rel="noopener noreferrer">
              Ver portafolio
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
