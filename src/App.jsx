import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Collections from './components/Collections.jsx';
import Catalog from './components/Catalog.jsx';
import CustomOrder from './components/CustomOrder.jsx';
import Process from './components/Process.jsx';
import Footer from './components/Footer.jsx';
import ProductModal from './components/ProductModal.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';
import { products } from './data/products.js';
import { categories } from './data/categories.js';
import { BASE, currentPath, productPath, productSlug } from './utils/catalog.js';
import { useReveal } from './hooks/useReveal.js';

const validCats = new Set(categories.map((c) => c.slug));

const readUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const c = params.get('c');
  const match = currentPath().match(/^\/p\/([^/]+)\/?$/);
  const product = match ? products.find((p) => productSlug(p) === decodeURIComponent(match[1]).toLowerCase()) : null;
  return {
    category: validCats.has(c) ? c : product?.category ?? 'all',
    query: params.get('q') ?? '',
    product: product ?? null,
  };
};

export default function App() {
  const initial = useMemo(readUrl, []);
  const [category, setCategory] = useState(initial.category);
  const [query, setQuery] = useState(initial.query);
  const [openProduct, setOpenProduct] = useState(initial.product);
  const pushedRef = useRef(false);
  useReveal();

  // Mantener la categoría y la búsqueda en la URL (para poder compartirla)
  useEffect(() => {
    if (openProduct) return;
    const params = new URLSearchParams();
    if (category !== 'all') params.set('c', category);
    if (query.trim()) params.set('q', query.trim());
    const qs = params.toString();
    const next = `${BASE}${qs ? `?${qs}` : ''}${window.location.hash}`;
    if (next !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.replaceState(null, '', next);
    }
  }, [category, query, openProduct]);

  // Botón "atrás" del celular cierra el detalle
  useEffect(() => {
    const onPop = () => {
      const s = readUrl();
      pushedRef.current = false;
      setOpenProduct(s.product);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const openDetail = useCallback((p) => {
    window.history.pushState({ product: p.id }, '', productPath(p));
    pushedRef.current = true;
    setOpenProduct(p);
  }, []);

  const closeDetail = useCallback(() => {
    if (pushedRef.current) {
      window.history.back();
    } else {
      setOpenProduct(null);
      window.history.replaceState(null, '', BASE);
    }
  }, []);

  const selectCategory = useCallback((slug, scroll = false) => {
    setCategory(slug);
    if (scroll) {
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#catalogo">
        Ir al catálogo
      </a>
      <Header />
      <main>
        <Hero />
        <Collections active={category} onSelect={(slug) => selectCategory(slug, true)} />
        <Catalog
          category={category}
          onCategory={selectCategory}
          query={query}
          onQuery={setQuery}
          onOpen={openDetail}
        />
        <Process />
        <CustomOrder />
      </main>
      <Footer onCategory={selectCategory} />
      <FloatingWhatsApp />
      {openProduct && <ProductModal product={openProduct} onClose={closeDetail} />}
    </>
  );
}
