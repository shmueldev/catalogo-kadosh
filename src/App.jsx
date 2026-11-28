import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import TopBar from './components/TopBar.jsx';
import HomePage from './components/HomePage.jsx';
import ListPage from './components/ListPage.jsx';
import ProductPage from './components/ProductPage.jsx';
import BottomBar from './components/BottomBar.jsx';
import Footer from './components/Footer.jsx';
import { products } from './data/products.js';
import { categories } from './data/categories.js';
import { BASE, currentPath, productPath, productSlug } from './utils/catalog.js';
import { config } from './config.js';

// ─────────────────────────────────────────────────────────────
//  Navegación simple por "páginas":
//    Inicio            → /
//    Lista de cuadros  → /?c=flores   (o /?c=todos)
//    Un cuadro         → /p/flo-001/
//  El botón "atrás" del celular funciona en todas.
// ─────────────────────────────────────────────────────────────

const validCats = new Set(['todos', ...categories.map((c) => c.slug)]);

const readUrl = () => {
  const match = currentPath().match(/^\/p\/([^/]+)\/?$/);
  if (match) {
    const slug = decodeURIComponent(match[1]).toLowerCase();
    const product = products.find((p) => productSlug(p) === slug);
    if (product) return { view: 'product', product, cat: product.category };
  }
  const params = new URLSearchParams(window.location.search);
  const c = params.get('c');
  if (c && validCats.has(c)) return { view: 'list', cat: c, q: params.get('q') ?? '' };
  return { view: 'home' };
};

const urlFor = (route) => {
  if (route.view === 'product') return productPath(route.product);
  if (route.view === 'list') return `${BASE}?c=${route.cat}`;
  return BASE;
};

const titleFor = (route) => {
  const base = config.businessName;
  if (route.view === 'product') return `${route.product.name} · ${base}`;
  if (route.view === 'list') {
    const cat = categories.find((c) => c.slug === route.cat);
    return `${cat ? cat.name : 'Todos los cuadros'} · ${base}`;
  }
  return `${base} · Cuadros decorativos para su hogar`;
};

export default function App() {
  const [route, setRoute] = useState(readUrl);
  const pendingScroll = useRef(null);
  const depth = useRef(0); // cuántas páginas hemos abierto dentro del sitio

  const go = useCallback((next) => {
    // Guardar dónde estaba la persona para volver al mismo punto
    window.history.replaceState({ ...(window.history.state || {}), scrollY: window.scrollY }, '');
    window.history.pushState({ scrollY: 0, depth: depth.current + 1 }, '', urlFor(next));
    depth.current += 1;
    pendingScroll.current = 0;
    setRoute(next);
  }, []);

  const back = useCallback(() => {
    if (depth.current > 0) {
      window.history.back();
      return;
    }
    // Llegó directo (por ejemplo desde un enlace de WhatsApp): subir un nivel
    const parent = route.view === 'product' ? { view: 'list', cat: route.product.category } : { view: 'home' };
    window.history.replaceState({ scrollY: 0 }, '', urlFor(parent));
    pendingScroll.current = 0;
    setRoute(parent);
  }, [route]);

  useEffect(() => {
    const onPop = (e) => {
      depth.current = e.state?.depth ?? 0;
      pendingScroll.current = e.state?.scrollY ?? 0;
      setRoute(readUrl());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useLayoutEffect(() => {
    document.title = titleFor(route);
    if (pendingScroll.current !== null) {
      window.scrollTo({ top: pendingScroll.current, behavior: 'instant' });
      pendingScroll.current = null;
    }
  }, [route]);

  const openList = (cat) => go({ view: 'list', cat });
  const openProduct = (product) => go({ view: 'product', product, cat: product.category });
  const goHome = () => (route.view === 'home' ? window.scrollTo({ top: 0 }) : go({ view: 'home' }));

  return (
    <>
      <TopBar onHome={goHome} onBack={route.view === 'home' ? null : back} />
      <main id="contenido" className="main">
        {route.view === 'home' && <HomePage onOpenList={openList} onOpenProduct={openProduct} />}
        {route.view === 'list' && (
          <ListPage key={route.cat} cat={route.cat} initialQuery={route.q} onOpenProduct={openProduct} onOpenList={openList} />
        )}
        {route.view === 'product' && (
          <ProductPage key={route.product.id} product={route.product} onOpenProduct={openProduct} onOpenList={openList} />
        )}
      </main>
      <Footer />
      <BottomBar product={route.view === 'product' ? route.product : null} />
    </>
  );
}
