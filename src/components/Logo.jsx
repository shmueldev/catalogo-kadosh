import { config } from '../config.js';
import { asset } from '../utils/catalog.js';

// Logotipo: imagen si config.logo existe; si no, el nombre en mayúsculas espaciadas.
export default function Logo() {
  if (config.logo) {
    return <img className="logo-img" src={asset(config.logo)} alt={config.businessName} height={32} />;
  }
  return <span className="wordmark">{config.businessName}</span>;
}
