import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { formatINR } from '../config/business';
import { PRODUCTS, type Product } from '../data/products';
import { BoutiqueImage } from './BoutiqueImage';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

export function SearchModal({
  open,
  onClose,
  onAddToCart,
  onViewProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const term = query.trim().toLowerCase();
  const matches = term
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.desc.toLowerCase().includes(term) ||
          p.tags.some((t) => t.toLowerCase().includes(term)),
      )
    : PRODUCTS.slice(0, 4);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-dark-charcoal/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-surface-card text-on-surface-card rounded-2xl shadow-xl border border-outline-subtle p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="search-modal-title"
            className="font-headline text-[22px] leading-7 font-semibold text-on-surface-card"
          >
            Search PAW &amp; POSH
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full bg-surface-container text-on-surface-container hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex items-center">
          <Search
            className="w-4 h-4 text-on-surface-muted absolute left-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            maxLength={100}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search beds, treats, leashes, grooming..."
            className="w-full rounded-full pl-11 pr-4 py-3 bg-surface text-on-surface border border-outline focus:border-primary focus:ring-2 focus:ring-accent-gold focus:outline-none text-sm"
          />
        </div>

        <div className="max-h-80 overflow-y-auto flex flex-col gap-2">
          {matches.length === 0 ? (
            <p className="font-body text-sm text-on-surface-muted py-6 text-center">
              No matching products found for “{query}”.
            </p>
          ) : (
            matches.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 p-2.5 rounded-xl bg-surface border border-outline-subtle"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewProduct(product);
                  }}
                  className="flex items-center gap-3 text-left min-w-0 flex-1"
                >
                  <BoutiqueImage
                    src={product.img}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-title text-sm font-semibold text-on-surface truncate">
                      {product.name}
                    </p>
                    <p className="font-body text-xs text-on-surface-muted tabular-nums">
                      {product.category} · {formatINR(product.price)}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-hover transition-colors whitespace-nowrap shrink-0"
                >
                  Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
