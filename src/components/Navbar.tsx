import { useEffect, useState } from 'react';
import { Menu, PawPrint, Search, ShoppingBag, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import type { PageRoute } from '../data/products';

interface NavbarProps {
  activeRoute: PageRoute;
  cartCount: number;
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'shop', label: 'Shop' },
  { route: 'about', label: 'About' },
  { route: 'contact', label: 'Contact' },
];

export function Navbar({
  activeRoute,
  cartCount,
  onNavigate,
  onOpenSearch,
  onOpenCart,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      id="site-header"
      className={`sticky top-0 z-40 border-b border-outline-subtle transition-colors duration-200 ${
        scrolled ? 'bg-surface-card shadow-sm' : 'bg-surface/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 text-primary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm"
        >
          <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
            <PawPrint className="w-5 h-5 fill-current" aria-hidden="true" />
          </span>
          <span className="font-headline text-[22px] leading-7 font-semibold text-primary tracking-tight whitespace-nowrap shrink-0">
            {BUSINESS_CONFIG.name}
          </span>
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm ${
                  isActive
                    ? 'text-primary border-b-2 border-accent-gold pb-1'
                    : 'text-on-surface hover:text-primary pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface-container hover:bg-primary hover:text-on-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold shrink-0"
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface-container hover:bg-primary hover:text-on-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold shrink-0"
          >
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-accent-gold text-on-accent-gold font-label text-xs font-semibold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('shop')}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            Shop Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface-container hover:bg-primary hover:text-on-primary transition-colors duration-150 shrink-0"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-surface-card border-t border-outline-subtle px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-left font-title text-base font-semibold py-2.5 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'text-primary bg-surface-container'
                      : 'text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('shop')}
              className="mt-1 inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
            >
              Shop Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
