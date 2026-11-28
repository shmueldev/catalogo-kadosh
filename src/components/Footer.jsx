import { Instagram, Phone, Truck } from 'lucide-react';
import { config } from '../config.js';
import { callLink, generalWaLink, instagramUrl, prettyPhone } from '../utils/catalog.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  const ig = instagramUrl();
  const tel = callLink();
  return (
    <footer className="footer">
      <div className="container">
        <Logo />
        <h2 className="footer__title">¿Tiene preguntas? Con gusto le ayudamos</h2>
        <ul className="footer__list">
          <li>
            <a href={generalWaLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={24} />
              WhatsApp: {prettyPhone(config.whatsappNumber)}
            </a>
          </li>
          {tel && (
            <li>
              <a href={tel}>
                <Phone size={24} aria-hidden="true" />
                Llamar: {prettyPhone(config.phone)}
              </a>
            </li>
          )}
          {ig && (
            <li>
              <a href={ig} target="_blank" rel="noopener noreferrer">
                <Instagram size={24} aria-hidden="true" />
                Instagram: @{config.instagram}
              </a>
            </li>
          )}
          {config.shipping && (
            <li>
              <Truck size={24} aria-hidden="true" />
              {config.shipping}
            </li>
          )}
        </ul>
        <p className="footer__small">
          © {new Date().getFullYear()} {config.businessName} · {config.city}. Las fotos son de referencia; los colores
          pueden variar un poco.
        </p>
      </div>
    </footer>
  );
}
