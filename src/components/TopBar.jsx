import { ArrowLeft } from 'lucide-react';
import Logo from './Logo.jsx';

// Barra superior: logotipo (lleva al inicio) y, fuera del inicio, un botón grande "Volver".
export default function TopBar({ onHome, onBack }) {
  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <button type="button" className="topbar__brand" onClick={onHome} aria-label="Ir al inicio">
          <Logo />
        </button>
      </div>
      {onBack && (
        <div className="backbar">
          <div className="container">
            <button type="button" className="back-btn" onClick={onBack}>
              <ArrowLeft size={24} strokeWidth={2.4} aria-hidden="true" />
              Volver
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
