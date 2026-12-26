/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { PRODUCTS, PageRoute } from './data/storeData';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { BranchesPage } from './pages/BranchesPage';
import { ContactPage } from './pages/ContactPage';

interface AppLocation {
  route: PageRoute;
  productId?: string;
}

function parseHash(): AppLocation {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === 'home') return { route: 'home' };
  if (raw === 'about') return { route: 'about' };
  if (raw === 'branches') return { route: 'branches' };
  if (raw === 'contact') return { route: 'contact' };
  if (raw.startsWith('product/')) {
    const id = raw.slice('product/'.length);
    const exists = PRODUCTS.some((p) => p.id === id);
    if (exists) return { route: 'product', productId: id };
  }
  return { route: 'home' };
}

function getPageTitle(loc: AppLocation): string {
  switch (loc.route) {
    case 'about':
      return 'من نحن — المنصوري عون الله لقطع غيار تويوتا هايلوكس';
    case 'branches':
      return 'فروعنا — المنصوري عون الله لقطع غيار تويوتا هايلوكس';
    case 'contact':
      return 'تواصل معنا — المنصوري عون الله لقطع غيار تويوتا هايلوكس';
    case 'product': {
      const product = PRODUCTS.find((p) => p.id === loc.productId) || PRODUCTS[0];
      return `${product.shortName} — المنصوري عون الله`;
    }
    case 'home':
    default:
      return 'المنصوري عون الله — كل قطع غيار الهايلوكس في مكان واحد';
  }
}

export default function App() {
  const [location, setLocation] = useState<AppLocation>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setLocation(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(location);
  }, [location]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigate = useCallback(
    (route: PageRoute, sectionId?: string) => {
      const nextHash = route === 'home' ? '#home' : `#${route}`;
      if (route !== location.route) {
        window.location.hash = nextHash;
        setLocation({ route });
        if (sectionId) {
          setTimeout(() => scrollToSection(sectionId), 80);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (sectionId) {
        scrollToSection(sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [location.route, scrollToSection]
  );

  const selectProduct = useCallback((productId: string) => {
    window.location.hash = `#product/${productId}`;
    setLocation({ route: 'product', productId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeProduct =
    PRODUCTS.find((p) => p.id === location.productId) || PRODUCTS[0];

  return (
    <Layout activeRoute={location.route} onNavigate={navigate}>
      {location.route === 'home' && (
        <HomePage
          onSelectProduct={selectProduct}
          onScrollToSection={scrollToSection}
        />
      )}
      {location.route === 'product' && (
        <ProductDetailsPage
          product={activeProduct}
          onSelectProduct={selectProduct}
          onNavigateHome={(sectionId) => navigate('home', sectionId)}
        />
      )}
      {location.route === 'about' && (
        <AboutPage onNavigateHome={(sectionId) => navigate('home', sectionId)} />
      )}
      {location.route === 'branches' && <BranchesPage />}
      {location.route === 'contact' && (
        <ContactPage onNavigateBranches={() => navigate('branches')} />
      )}
    </Layout>
  );
}
