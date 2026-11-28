import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { config } from '../config.js';
import { customWaLink } from '../utils/catalog.js';
import Logo from './Logo.jsx';

const links = [
  { href: '#colecciones', label: 'Colecciones' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#personalizados', label: 'Personalizados' },
  { href: '#contacto', label: 'Contacto' },
];

function Ticker() {
  const items = config.ticker ?? [];
  if (!items.length) return null;
  // Se repite para que la animación sea continua
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="ticker" aria-label={items.join(' · ')}>
      <div className="ticker__track" aria-hidden="true">
        {[0, 1].map((k) => (
          <span key={k} className="ticker__row">
            {row.map((t, i) => (
              <span key={i}>
                {t}
                <i>•</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
      <Ticker />
      <div className="container header__inner">
        <a href="#inicio" className="brand" aria-label={`${config.businessName}, inicio`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav id="menu" className="nav" aria-label="Principal">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a className="btn btn--gold btn--sm" href={customWaLink()} target="_blank" rel="noopener noreferrer">
            Cotizar
          </a>
          <button
            className="icon-btn nav-toggle"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
    </header>
  );
}
