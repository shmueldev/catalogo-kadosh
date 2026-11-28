import { Phone } from 'lucide-react';
import { callLink, generalWaLink, productWaLink } from '../utils/catalog.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

// Barra fija abajo: el botón verde de WhatsApp siempre visible (y "Llamar" si hay teléfono).
export default function BottomBar({ product }) {
  const tel = callLink();
  return (
    <div className="bottombar" role="region" aria-label="Contacto rápido">
      <div className="container bottombar__inner">
        <a
          className="btn btn--wa btn--grow"
          href={product ? productWaLink(product) : generalWaLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={26} />
          {product ? 'Pedir este cuadro' : 'Escribir por WhatsApp'}
        </a>
        {tel && (
          <a className="btn btn--call" href={tel} aria-label="Llamar por teléfono">
            <Phone size={24} strokeWidth={2.2} aria-hidden="true" />
            <span className="btn--call__text">Llamar</span>
          </a>
        )}
      </div>
    </div>
  );
}
