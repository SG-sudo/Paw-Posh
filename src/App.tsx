import { useCallback, useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchModal } from './components/SearchModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import {
  PRODUCTS,
  type CartItem,
  type CategorySlug,
  type PageRoute,
  type Product,
} from './data/products';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';

const CART_STORAGE_KEY = 'paw_posh_cart_v2';
const MAX_ITEM_QTY = 99;

/**
 * Reconciles persisted cart entries strictly against the authoritative
 * product catalog so tampered/corrupted localStorage cannot spoof prices,
 * inject negative quantities, or supply unsafe image URLs.
 */
function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const catalogById = new Map(PRODUCTS.map((p) => [p.id, p]));
    const sanitized: CartItem[] = [];
    const seenKeys = new Set<string>();

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const record = entry as Record<string, unknown>;
      if (typeof record.id !== 'string') continue;

      const product = catalogById.get(record.id);
      if (!product) continue;

      const rawQty = Number(record.qty);
      if (!Number.isFinite(rawQty) || rawQty <= 0) continue;
      const safeQty = Math.min(MAX_ITEM_QTY, Math.max(1, Math.floor(rawQty)));

      const requestedVariant =
        typeof record.variant === 'string' ? record.variant : undefined;
      const validVariant =
        requestedVariant && product.variants?.includes(requestedVariant)
          ? requestedVariant
          : product.variants?.[0];

      const key = `${product.id}::${validVariant ?? ''}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      sanitized.push({
        id: product.id,
        name: product.name,
        price: product.price,
        img: product.img,
        qty: safeQty,
        variant: validVariant,
      });
    }

    return sanitized;
  } catch {
    return [];
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>('All');
  const [bookingTab, setBookingTab] = useState<'grooming' | 'vet'>('grooming');
  const [selectedVetService, setSelectedVetService] = useState<string | undefined>();
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [cart]);

  useEffect(() => {
    const anyModalOpen = cartOpen || searchOpen || Boolean(activeProduct);
    if (!anyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [cartOpen, searchOpen, activeProduct]);

  const handleNavigate = useCallback(
    (
      route: PageRoute,
      category?: CategorySlug,
      scrollTarget?: 'faq' | 'booking',
    ) => {
      setActiveRoute(route);
      if (category) {
        setSelectedCategory(category);
      }
      if (scrollTarget && route === 'contact') {
        setTimeout(() => {
          document
            .getElementById(scrollTarget)
            ?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [],
  );

  const handleSelectCategory = useCallback((cat: CategorySlug) => {
    setSelectedCategory(cat);
    setActiveRoute('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBookVet = useCallback((serviceTitle?: string) => {
    setBookingTab('vet');
    setSelectedVetService(serviceTitle);
    setActiveRoute('contact');
    setTimeout(() => {
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, qty = 1, variant?: string) => {
      const safeAddQty = Math.min(
        MAX_ITEM_QTY,
        Math.max(1, Math.floor(Number(qty) || 1)),
      );
      setCart((prev) => {
        const chosenVariant =
          variant && product.variants?.includes(variant)
            ? variant
            : product.variants?.[0];
        const existingIndex = prev.findIndex(
          (item) => item.id === product.id && item.variant === chosenVariant,
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            qty: Math.min(MAX_ITEM_QTY, updated[existingIndex].qty + safeAddQty),
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.img,
            qty: safeAddQty,
            variant: chosenVariant,
          },
        ];
      });
      setCartOpen(true);
    },
    [],
  );

  const handleUpdateQty = useCallback(
    (id: string, delta: number, variant?: string) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.id === id && item.variant === variant
              ? { ...item, qty: Math.min(MAX_ITEM_QTY, item.qty + delta) }
              : item,
          )
          .filter((item) => item.qty > 0),
      );
    },
    [],
  );

  const handleRemoveItem = useCallback((id: string, variant?: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.variant === variant)),
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleCloseCart = useCallback(() => {
    setCartOpen(false);
    setCart([]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Navbar
        activeRoute={activeRoute}
        cartCount={cartCount}
        onNavigate={(route) => handleNavigate(route)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <Home
            onSelectCategory={handleSelectCategory}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onViewProduct={setActiveProduct}
            onBookVet={handleBookVet}
          />
        )}
        {activeRoute === 'shop' && (
          <Shop
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onViewProduct={setActiveProduct}
          />
        )}
        {activeRoute === 'about' && (
          <About
            onNavigate={(route, scrollTarget) =>
              handleNavigate(route, undefined, scrollTarget)
            }
          />
        )}
        {activeRoute === 'contact' && (
          <Contact
            initialBookingTab={bookingTab}
            selectedVetService={selectedVetService}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onViewProduct={setActiveProduct}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={handleCloseCart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseShop={() => handleNavigate('shop', 'All')}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <WhatsAppButton />
    </div>
  );
}
