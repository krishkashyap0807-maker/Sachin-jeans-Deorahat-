import { useState, useEffect, useCallback } from 'react';
import {
  DEFAULT_BUSINESS_CONFIG,
  STORE_CONFIG_STORAGE_KEY,
  mergeBusinessConfig,
  type BusinessConfig,
  type EditableBusinessFields,
} from './config/businessConfig';
import { CATEGORIES } from './data/catalogue';
import {
  buildNavigationHref,
  getCategoryByRoute,
  resolveAssetUrl,
  resolveRouteFromLocation,
  type PageRoute,
  type ProductItem,
} from './utils/catalogueLogic';
import { isHashRoutingActive } from './utils/navigation';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { StoreSettingsModal } from './components/StoreSettingsModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CategoryPage } from './pages/CategoryPage';

const BASE_URL = import.meta.env.BASE_URL || '/';

function readStoredOverrides(): Partial<EditableBusinessFields> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORE_CONFIG_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<EditableBusinessFields>) : null;
  } catch {
    return null;
  }
}

function loadInitialBusinessConfig(): BusinessConfig {
  return mergeBusinessConfig(DEFAULT_BUSINESS_CONFIG, readStoredOverrides());
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined'
      ? resolveRouteFromLocation(window.location.pathname, window.location.hash, BASE_URL)
      : '/'
  );
  const [baseFileConfig, setBaseFileConfig] = useState<BusinessConfig>(DEFAULT_BUSINESS_CONFIG);
  const [config, setConfig] = useState<BusinessConfig>(loadInitialBusinessConfig);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Load editable public/business-config.json without requiring code edits
  useEffect(() => {
    let active = true;
    fetch(resolveAssetUrl('business-config.json', BASE_URL), { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: Partial<EditableBusinessFields> | null) => {
        if (!active || !json) return;
        const mergedFileBase = mergeBusinessConfig(DEFAULT_BUSINESS_CONFIG, json);
        setBaseFileConfig(mergedFileBase);
        setConfig(mergeBusinessConfig(mergedFileBase, readStoredOverrides()));
      })
      .catch(() => {
        // Fallback silently to DEFAULT_BUSINESS_CONFIG if offline or unavailable
      });

    return () => {
      active = false;
    };
  }, []);

  const navigate = useCallback((route: PageRoute) => {
    setCurrentRoute(route);
    if (typeof window !== 'undefined') {
      const useHash = isHashRoutingActive();
      const targetHref = buildNavigationHref(route, BASE_URL, useHash);
      if (useHash) {
        if (window.location.hash !== targetHref) {
          window.location.hash = targetHref;
        }
      } else if (window.location.pathname !== targetHref) {
        window.history.pushState({}, '', targetHref);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setCurrentRoute(
        resolveRouteFromLocation(window.location.pathname, window.location.hash, BASE_URL)
      );
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Update document title & description dynamically per route for SEO & browser tabs
  useEffect(() => {
    const category = getCategoryByRoute(CATEGORIES, currentRoute);
    let title = `${config.businessName} – Style, Comfort & Everything You Need`;
    let description =
      `Explore men's and women's fashion, watches, perfumes, accessories, furniture, and electronics under one roof at ${config.businessName}.`;

    if (category) {
      title = `${category.title} | ${config.businessName}`;
      description = category.description;
    } else if (currentRoute === '/about') {
      title = `About Us | ${config.businessName}`;
      description =
        `Learn about ${config.businessName} — a multi-category retail showroom offering established apparel, accessories, furniture, and electronics brands.`;
    } else if (currentRoute === '/contact') {
      title = `Contact Us | ${config.businessName}`;
      description =
        `Contact ${config.businessName} via WhatsApp or phone, view business hours, and find showroom directions on Google Maps.`;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [currentRoute, config.businessName]);

  const handleSaveSettings = (fields: EditableBusinessFields) => {
    try {
      window.localStorage.setItem(STORE_CONFIG_STORAGE_KEY, JSON.stringify(fields));
    } catch {
      // Ignore storage quota restrictions
    }
    setConfig(mergeBusinessConfig(baseFileConfig, fields));
  };

  const handleResetSettings = () => {
    try {
      window.localStorage.removeItem(STORE_CONFIG_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setConfig(baseFileConfig);
  };

  const activeCategory = getCategoryByRoute(CATEGORIES, currentRoute);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1B1917]">
      <Header currentRoute={currentRoute} onNavigate={navigate} config={config} />

      <main className="flex-1">
        {currentRoute === '/' && (
          <HomePage
            config={config}
            onNavigate={navigate}
            onSelectProduct={setSelectedProduct}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {currentRoute === '/about' && (
          <AboutPage config={config} onNavigate={navigate} />
        )}

        {currentRoute === '/contact' && (
          <ContactPage config={config} onOpenSettings={() => setSettingsOpen(true)} />
        )}

        {activeCategory && (
          <CategoryPage
            category={activeCategory}
            config={config}
            onNavigate={navigate}
            onSelectProduct={setSelectedProduct}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        config={config}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <ProductModal
        product={selectedProduct}
        config={config}
        onClose={() => setSelectedProduct(null)}
      />

      <StoreSettingsModal
        isOpen={settingsOpen}
        config={config}
        onSave={handleSaveSettings}
        onReset={handleResetSettings}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
