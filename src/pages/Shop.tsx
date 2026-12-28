import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { type CategorySlug, PRODUCTS, type Product } from '../data/products';

interface ShopProps {
  selectedCategory: CategorySlug;
  onSelectCategory: (cat: CategorySlug) => void;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

const FILTER_CATEGORIES: CategorySlug[] = [
  'All',
  'Dogs',
  'Cats',
  'Food & Treats',
  'Toys',
  'Beds',
  'Grooming',
];

type PriceRange = 'all' | 'under-700' | '700-1500' | 'over-1500';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function Shop({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onViewProduct,
}: ShopProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'All' ||
        product.category === selectedCategory ||
        product.tags.includes(selectedCategory);

      const matchesPrice =
        priceRange === 'all' ||
        (priceRange === 'under-700' && product.price < 700) ||
        (priceRange === '700-1500' && product.price >= 700 && product.price <= 1500) ||
        (priceRange === 'over-1500' && product.price > 1500);

      const matchesTerm =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.desc.toLowerCase().includes(term);

      return matchesCat && matchesPrice && matchesTerm;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(b.bestSeller) - Number(a.bestSeller);
    });
  }, [selectedCategory, priceRange, searchQuery, sortBy]);

  const handleReset = () => {
    onSelectCategory('All');
    setPriceRange('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    priceRange !== 'all' ||
    searchQuery.trim() !== '';

  return (
    <div className="bg-surface min-h-[70vh]">
      <section className="bg-surface-container border-b border-outline-subtle py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-3">
          <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
            PAW &amp; POSH Collection
          </span>
          <h1 className="font-display text-4xl md:text-[44px] md:leading-[52px] font-semibold text-on-surface-container text-balance">
            {selectedCategory === 'All' ? 'Shop All Pet Essentials' : selectedCategory}
          </h1>
          <p className="font-body text-base text-on-surface-muted max-w-2xl">
            Browse 12 thoughtfully crafted essentials across bedding, small-batch treats,
            leather gear, playful toys, and botanical grooming care.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          {/* Category, Search, Price & Sort controls */}
          <div className="flex flex-col gap-4 pb-6 border-b border-outline-subtle">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {FILTER_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className={`px-4 py-2 rounded-full font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-card text-on-surface-card border-outline-subtle hover:border-primary'
                    }`}
                  >
                    {cat === 'All' ? 'All Products' : cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex items-center flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  maxLength={100}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search beds, treats, collars, grooming..."
                  className="w-full rounded-full pl-10 pr-4 py-2.5 bg-surface-card text-on-surface border border-outline focus:border-primary focus:ring-2 focus:ring-accent-gold focus:outline-none text-sm"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <select
                  aria-label="Filter by price"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                  className="rounded-full px-4 py-2.5 bg-surface-card text-on-surface border border-outline focus:border-primary focus:ring-2 focus:ring-accent-gold focus:outline-none text-sm"
                >
                  <option value="all">Price: All</option>
                  <option value="under-700">Under ₹700</option>
                  <option value="700-1500">₹700 – ₹1,500</option>
                  <option value="over-1500">Over ₹1,500</option>
                </select>

                <div className="relative flex items-center">
                  <SlidersHorizontal
                    className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    aria-label="Sort products"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full sm:w-auto rounded-full pl-10 pr-8 py-2.5 bg-surface-card text-on-surface border border-outline focus:border-primary focus:ring-2 focus:ring-accent-gold focus:outline-none text-sm"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-on-surface-muted">
            <span className="tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} product
              {PRODUCTS.length === 1 ? '' : 's'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="font-semibold text-primary hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-16 px-6 rounded-2xl bg-surface-card border border-outline-subtle text-center flex flex-col items-center gap-3">
              <p className="font-headline text-xl font-semibold text-on-surface-card">
                No products match your filters
              </p>
              <p className="font-body text-sm text-on-surface-muted max-w-md">
                Try another category, adjust the price range, or clear your search term to
                explore all 12 PAW &amp; POSH essentials.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
              >
                View All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
