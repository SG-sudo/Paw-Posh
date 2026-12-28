import { ArrowRight, Heart, Leaf, Sparkles } from 'lucide-react';
import { BoutiqueImage } from '../components/BoutiqueImage';
import {
  COMMUNITY_IMAGE,
  GROOMING_STUDIO_IMAGE,
  HERO_IMAGE,
  TEAM_MEMBERS,
  TREAT_BAR_IMAGE,
  VET_CLINIC_IMAGE,
  type PageRoute,
} from '../data/products';

interface AboutProps {
  onNavigate: (
    route: PageRoute,
    scrollTarget?: 'faq' | 'booking',
  ) => void;
}

const PHILOSOPHY_VALUES = [
  {
    icon: Leaf,
    title: 'Wholesome Ingredients',
    description:
      'Every treat pouch and wash is vetted for clean sourcing—free from harsh fillers, synthetic dyes, or unnecessary additives.',
  },
  {
    icon: Heart,
    title: 'Calm-First Care',
    description:
      'From fear-free vet exams and low-stress grooming appointments to whisker-friendly ceramic bowls, comfort always comes first.',
  },
  {
    icon: Sparkles,
    title: 'Designed for Living',
    description:
      'Muted linen, warm stoneware, and vegetable-tanned leather that belong harmoniously inside your home.',
  },
];

export function About({ onNavigate }: AboutProps) {
  return (
    <div className="bg-surface">
      {/* Our Story */}
      <section className="bg-surface-container border-b border-outline-subtle py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-5">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-[44px] md:leading-[52px] font-semibold text-on-surface-container text-balance">
              A Neighborhood Boutique Built for Happy Tails
            </h1>
            <p className="font-body text-base leading-7 text-on-surface-muted text-pretty">
              Founded on Bosepukur Road in Kasba, Kolkata, PAW &amp; POSH began with a
              simple wish: to replace harsh fluorescent pet aisles with a warm, sunlit
              space where pet parents feel genuinely welcomed, pets receive calm care, and
              every product earns its shelf.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
              >
                Explore the Shop
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary font-label text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors"
              >
                Visit Our Boutique
              </button>
            </div>
          </div>

          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-outline-subtle shadow-sm">
            <BoutiqueImage
              src={HERO_IMAGE}
              alt="Inside the sunlit PAW & POSH boutique"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-12 md:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
              Our Philosophy
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface text-balance">
              Thoughtful Standards in Every Aisle
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PHILOSOPHY_VALUES.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="bg-surface-card rounded-2xl p-8 border border-outline-subtle shadow-sm flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-surface-container text-primary flex items-center justify-center">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-[22px] leading-7 font-semibold text-on-surface-card">
                  {title}
                </h3>
                <p className="font-body text-[15px] leading-6 text-on-surface-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Boutique */}
      <section className="py-12 md:py-20 bg-surface-container border-y border-outline-subtle">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
              Our Boutique
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface-container text-balance">
              Three Welcoming Spaces Under One Roof
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-outline-subtle shadow-sm">
              <BoutiqueImage
                src={TREAT_BAR_IMAGE}
                alt="Freshly baked biscuits in glass jars at the Kasba Treat Bar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
                Kasba Treat Bar
              </span>
              <h3 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface-container">
                Baked Fresh Every Week
              </h3>
              <p className="font-body text-[15px] leading-6 text-on-surface-muted text-pretty">
                Stop by with your pup to sample oven-baked pumpkin, oat, and peanut butter
                biscuits straight from our apothecary jars. Every batch is crafted without
                wheat, corn, or artificial preservatives, and packed in recyclable kraft
                pouches or refillable glass jars.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1 flex flex-col gap-4">
              <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
                The Grooming Studio &amp; Vet Suite
              </span>
              <h3 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface-container">
                Calm Coat Care &amp; Veterinary Wellness
              </h3>
              <p className="font-body text-[15px] leading-6 text-on-surface-muted text-pretty">
                Tucked behind our main boutique floor, our sunlit grooming studio and
                in-house vet consultation room handle one companion at a time with warm
                oat washes, quiet dryers, and gentle preventive checkups.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'booking')}
                className="self-start inline-flex items-center gap-2 font-label text-sm font-semibold text-primary hover:underline"
              >
                Book Grooming or Vet Visit
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-outline-subtle shadow-sm">
                <BoutiqueImage
                  src={GROOMING_STUDIO_IMAGE}
                  alt="Serene sunlit grooming studio at PAW & POSH"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-outline-subtle shadow-sm">
                <BoutiqueImage
                  src={VET_CLINIC_IMAGE}
                  alt="In-house veterinary wellness suite at PAW & POSH"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-12 md:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-1.5 mb-10">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
              Meet the Team
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface">
              Your Neighborhood Care Guides
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="bg-surface-card rounded-2xl p-6 border border-outline-subtle shadow-sm flex flex-col gap-2"
              >
                <p className="font-headline text-xl font-semibold text-on-surface-card">
                  {member.name}
                </p>
                <p className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
                  {member.role}
                </p>
                <p className="font-body text-sm leading-6 text-on-surface-muted mt-2">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Community */}
      <section className="py-12 md:py-20 bg-surface-container border-t border-outline-subtle">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-outline-subtle shadow-sm">
            <BoutiqueImage
              src={COMMUNITY_IMAGE}
              alt="Neighborhood pet parents gathering outside PAW & POSH boutique"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-5">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
              Our Community
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface-container text-balance">
              Gathering Neighbors, Rescues &amp; Best Friends
            </h2>
            <p className="font-body text-[15px] leading-6 text-on-surface-muted text-pretty">
              Every first Saturday of the month we host adoption afternoons, puppy
              socialization coffee mornings, and free wellness Q&amp;As with Dr. Sen.
              Every purchase helps fund blankets and nourishment for local foster homes.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="self-start inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
            >
              Visit Our Boutique
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
