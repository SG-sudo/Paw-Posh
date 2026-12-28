import {
  Armchair,
  ArrowRight,
  BadgeCheck,
  Heart,
  PawPrint,
  Star,
} from 'lucide-react';
import { BoutiqueImage } from '../components/BoutiqueImage';
import { ProductCard } from '../components/ProductCard';
import { VetServicesSection } from '../components/VetServicesSection';
import {
  CATEGORIES,
  GALLERY_ITEMS,
  HERO_IMAGE,
  PRODUCTS,
  REVIEWS,
  type CategorySlug,
  type Product,
} from '../data/products';

interface HomeProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onBookVet: (serviceTitle?: string) => void;
}

const EXPERIENCE_ITEMS = [
  {
    icon: BadgeCheck,
    title: 'Premium Quality',
    description:
      'Carefully selected pet products crafted with wholesome ingredients, durable textiles, and pet-safe finishes.',
  },
  {
    icon: Heart,
    title: 'Pet-Loving Service',
    description:
      'Friendly, knowledgeable customer support from nutrition advisors, groomers, and veterinarians who treat your companion like family.',
  },
  {
    icon: Armchair,
    title: 'Everyday Comfort',
    description:
      'Essentials designed for happy pets and harmonious homes—blending cozy ergonomics with timeless style.',
  },
];

export function Home({
  onSelectCategory,
  onAddToCart,
  onViewProduct,
  onBookVet,
}: HomeProps) {
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);

  return (
    <>
      {/* Cinematic Hero */}
      <section className="relative overflow-hidden bg-primary">
        <div className="relative min-h-[540px] md:min-h-[620px] flex items-center">
          <BoutiqueImage
            src={HERO_IMAGE}
            alt="Golden retriever and fluffy cat sitting together in the sunlit PAW & POSH boutique"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-charcoal/80 via-dark-charcoal/55 to-dark-charcoal/20" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-12 md:py-20">
            <div className="max-w-xl flex flex-col gap-6">
              <span className="inline-flex items-center gap-1.5 self-start px-4 py-1.5 rounded-full bg-accent-gold text-on-accent-gold font-label text-xs font-semibold uppercase tracking-wider">
                <PawPrint className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                PAW &amp; POSH Boutique
              </span>

              <h1 className="font-display text-4xl sm:text-5xl md:text-[56px] md:leading-[64px] tracking-[-0.5px] font-semibold text-warm-ivory text-balance">
                A Better Life for Your Best Friend
              </h1>

              <p className="font-body text-lg leading-7 text-warm-ivory/95 text-pretty max-w-prose">
                Discover thoughtfully selected food, toys, accessories, grooming, and
                gentle veterinary care essentials for pets you love.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectCategory('All')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                >
                  Shop Pet Essentials
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#categories"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-warm-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-ivory"
                >
                  Explore Categories
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section id="categories" className="py-12 md:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
                Curated Collections
              </span>
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface text-balance">
                Shop by Category
              </h2>
            </div>
            <p className="font-body text-[15px] leading-6 text-on-surface-muted max-w-md text-pretty">
              Every aisle is curated for comfort, safety, and everyday joy for dogs and
              cats.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className="group text-left bg-surface-card text-on-surface-card rounded-2xl p-4 border border-outline-subtle shadow-sm flex flex-col justify-between gap-3 transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
              >
                <div className="flex flex-col gap-3 w-full">
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-surface-container">
                    <BoutiqueImage
                      src={cat.img}
                      alt={cat.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-headline text-[22px] leading-7 font-semibold text-on-surface-card group-hover:text-primary transition-colors">
                    {cat.title}
                  </h3>
                  <p className="font-body text-[13px] leading-5 text-on-surface-muted">
                    {cat.description}
                  </p>
                </div>
                <span className="font-label text-sm font-semibold text-primary inline-flex items-center gap-1.5 pt-2 border-t border-outline-subtle w-full">
                  Shop Category
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-12 md:py-20 bg-surface-container">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
                Community Favorites
              </span>
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface-container text-balance">
                Best Sellers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="font-label text-sm font-semibold text-primary inline-flex items-center gap-1.5 hover:underline self-start md:self-auto"
            >
              View All Products
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* In-House Veterinary Services */}
      <VetServicesSection onBookVet={onBookVet} />

      {/* The PAW & POSH Experience */}
      <section className="py-12 md:py-20 bg-surface-container">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
              Our Promise
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface-container text-balance">
              The PAW &amp; POSH Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {EXPERIENCE_ITEMS.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="bg-surface-card text-on-surface-card rounded-2xl p-8 border border-outline-subtle shadow-sm flex flex-col items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-surface-container text-primary flex items-center justify-center">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-[22px] leading-7 font-semibold text-on-surface-card">
                  {title}
                </h3>
                <p className="font-body text-[15px] leading-6 text-on-surface-muted text-pretty">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pet Lifestyle Gallery */}
      <section className="py-12 md:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
                Life With PAW &amp; POSH
              </span>
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface text-balance">
                Pet Lifestyle Gallery
              </h2>
            </div>
            <p className="font-body text-[13px] leading-5 text-on-surface-muted">
              Scroll horizontally to explore cozy naps, playful afternoons, and boutique
              moments.
            </p>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.id}
                className="shrink-0 w-72 sm:w-80 snap-start bg-surface-card rounded-2xl p-2.5 border border-outline-subtle shadow-sm"
              >
                <BoutiqueImage
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-56 object-cover rounded-xl"
                />
                <figcaption className="font-body text-[13px] leading-5 text-on-surface-muted pt-2.5 px-1">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-12 md:py-20 bg-surface-container">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
              Happy Tails
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface-container text-balance">
              Loved by Pets &amp; Their People
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-surface-card rounded-2xl p-6 border border-outline-subtle shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div
                    className="flex items-center gap-1 text-accent-gold"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-accent-gold text-accent-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-[15px] leading-6 text-on-surface-card text-pretty">
                    {review.quote}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-subtle">
                  <p className="font-title text-base font-semibold text-on-surface-card">
                    {review.author}
                  </p>
                  <p className="font-body text-[13px] leading-5 text-on-surface-muted">
                    {review.pet}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-12 md:py-20 bg-surface border-t border-outline-subtle">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-6">
          <PawPrint
            className="w-11 h-11 text-primary fill-primary"
            aria-hidden="true"
          />
          <h2 className="font-display text-3xl sm:text-4xl md:text-[44px] md:leading-[52px] font-semibold text-on-surface text-balance">
            Give Your Best Friend the Best
          </h2>
          <p className="font-body text-lg leading-7 text-on-surface-muted max-w-xl text-pretty">
            Explore our full collection of small-batch treats, cozy bedding, daily
            essentials, and gentle veterinary care crafted for happy companions.
          </p>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            Explore the Shop
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
