import { useEffect, useState } from 'react';
import { generalWaLink } from '../utils/catalog.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

// Botón flotante que aparece al bajar por la página
export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={generalWaLink()}
      className={`fab ${show ? 'fab--show' : ''}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      tabIndex={show ? 0 : -1}
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
