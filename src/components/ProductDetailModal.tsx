import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingCart, Star, X } from 'lucide-react';
import { formatINR } from '../config/business';
import type { Product } from '../data/products';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { BoutiqueImage } from './BoutiqueImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number, variant?: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants?.[0]);
    setQty(1);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const waHref = buildWhatsAppUrl(
    buildProductInquiryMessage(product.name, product.price, selectedVariant),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-charcoal/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-card text-on-surface-card rounded-2xl shadow-xl border border-outline-subtle grid grid-cols-1 md:grid-cols-2">
        <div className="relative bg-surface-container min-h-[300px] md:min-h-[460px]">
          <BoutiqueImage
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.bestSeller && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent-gold text-on-accent-gold font-label text-xs font-semibold">
              Best Seller
            </span>
          )}
        </div>

        <div className="p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-xs text-on-surface-muted font-medium">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-on-surface-card tabular-nums">
                    <Star
                      className="w-3.5 h-3.5 text-accent-gold fill-accent-gold"
                      aria-hidden="true"
                    />
                    {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                  </span>
                </div>
                <h2
                  id="pdp-modal-title"
                  className="font-headline text-2xl md:text-3xl font-semibold text-on-surface-card"
                >
                  {product.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-9 h-9 rounded-full bg-surface-container text-on-surface-container hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="font-title text-2xl font-semibold text-primary tabular-nums">
              {formatINR(product.price)}
            </p>

            <p className="font-body text-sm leading-6 text-on-surface-muted">
              {product.desc}
            </p>

            <ul className="flex flex-col gap-2 pt-2 border-t border-outline-subtle">
              {product.details.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-body text-sm text-on-surface-card"
                >
                  <Check
                    className="w-4 h-4 text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {product.variants && product.variants.length > 0 && (
              <div className="flex flex-col gap-2 pt-2">
                <span className="font-label text-xs font-semibold text-on-surface-muted uppercase tracking-wider">
                  Select Option
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                          active
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface text-on-surface border-outline hover:border-primary'
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <p className="font-body text-xs text-on-surface-muted bg-surface p-3 rounded-xl border border-outline-subtle">
              <span className="font-semibold text-on-surface-card">Care note:</span>{' '}
              {product.careNote}
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2 border-t border-outline-subtle">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-7 h-7 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="font-label text-sm font-semibold tabular-nums min-w-[1.5rem] text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  disabled={qty >= 99}
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="w-7 h-7 rounded-full hover:bg-surface-container disabled:opacity-40 flex items-center justify-center transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty, selectedVariant);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                Add to Bag · {formatINR(product.price * qty)}
              </button>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-outline text-primary font-label text-sm font-semibold hover:bg-surface-container transition-colors"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
