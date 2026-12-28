import { ShoppingCart, Star } from 'lucide-react';
import { formatINR } from '../config/business';
import type { Product } from '../data/products';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { BoutiqueImage } from './BoutiqueImage';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onViewProduct,
}: ProductCardProps) {
  const waHref = buildWhatsAppUrl(
    buildProductInquiryMessage(product.name, product.price),
  );

  return (
    <article className="bg-surface-card text-on-surface-card rounded-2xl p-4 border border-outline-subtle shadow-sm flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-1">
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => onViewProduct(product)}
          className="group relative aspect-square w-full rounded-xl bg-surface-container overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
        >
          <BoutiqueImage
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {product.bestSeller && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-accent-gold text-on-accent-gold font-label text-xs font-semibold">
              Best Seller
            </span>
          )}
        </button>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-subtle">
          <span className="font-label text-xs font-semibold text-on-surface-muted tracking-wider uppercase">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 font-label text-xs font-semibold text-on-surface-card tabular-nums">
            <Star
              className="w-3.5 h-3.5 text-accent-gold fill-accent-gold"
              aria-hidden="true"
            />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewProduct(product)}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm"
        >
          <h3 className="font-title text-xl leading-7 font-semibold text-on-surface-card hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="font-body text-sm leading-5 text-on-surface-muted mt-1 line-clamp-2">
            {product.desc}
          </p>
        </button>
      </div>

      <footer className="flex flex-col gap-2 pt-3 border-t border-outline-subtle">
        <div className="flex items-center justify-between gap-2">
          <span className="font-title text-xl font-semibold text-primary tabular-nums">
            {formatINR(product.price)}
          </span>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
            Add to Cart
          </button>
        </div>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full border border-outline text-primary font-label text-xs font-semibold hover:bg-surface-container transition-colors whitespace-nowrap"
        >
          Ask on WhatsApp
        </a>
      </footer>
    </article>
  );
}
