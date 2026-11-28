import { Instagram, MapPin, Clock, Mail, Truck } from 'lucide-react';
import { config } from '../config.js';
import { categories } from '../data/categories.js';
import { generalWaLink, instagramUrl } from '../utils/catalog.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import Logo from './Logo.jsx';

const prettyPhone = (n) => {
  const d = String(n);
  return d.length === 12 ? `${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}` : `+${d}`;
};

export default function Footer({ onCategory }) {
  const ig = instagramUrl();
  return (
    <footer id="contacto" className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>{config.tagline}. Hogares, oficinas y marcas que quieren destacar.</p>
        </div>

        <div>
          <h2 className="footer__title">Colecciones</h2>
          <ul className="footer__list">
            {categories.map((c) => (
              <li key={c.slug}>
                <a href="#catalogo" onClick={() => onCategory?.(c.slug)}>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer__title">Contacto</h2>
          <ul className="footer__list">
            <li>
              <a href={generalWaLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} />
                WhatsApp {prettyPhone(config.whatsappNumber)}
              </a>
            </li>
            {ig && (
              <li>
                <a href={ig} target="_blank" rel="noopener noreferrer">
                  <Instagram size={16} strokeWidth={1.5} aria-hidden="true" />@{config.instagram}
                </a>
              </li>
            )}
            {config.email && (
              <li>
                <a href={`mailto:${config.email}`}>
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  {config.email}
                </a>
              </li>
            )}
            {config.shipping && (
              <li>
                <Truck size={16} strokeWidth={1.5} aria-hidden="true" />
                {config.shipping}
              </li>
            )}
            {config.hours && (
              <li>
                <Clock size={16} strokeWidth={1.5} aria-hidden="true" />
                {config.hours}
              </li>
            )}
            {config.city && (
              <li>
                <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                {config.city}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>
          © {new Date().getFullYear()} {config.businessName} — {config.city}
        </p>
        <p>Imágenes ilustrativas · los colores pueden variar levemente</p>
      </div>
    </footer>
  );
}
