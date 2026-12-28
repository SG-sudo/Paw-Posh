import { FormEvent, useState } from 'react';
import { Bookmark, Camera, MessageCircle, PawPrint } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import type { CategorySlug, PageRoute } from '../data/products';
import { buildGeneralChatMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (
    route: PageRoute,
    category?: CategorySlug,
    scrollTarget?: 'faq' | 'booking',
  ) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setEmailError('Please enter a valid email address.');
      setSubscribed(false);
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-primary text-on-primary pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-on-primary/20">
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-on-primary self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm"
            >
              <span className="w-9 h-9 rounded-full bg-accent-gold text-on-accent-gold flex items-center justify-center shrink-0">
                <PawPrint className="w-5 h-5 fill-current" aria-hidden="true" />
              </span>
              <span className="font-headline text-[22px] leading-7 font-semibold text-on-primary">
                {BUSINESS_CONFIG.name}
              </span>
            </button>
            <p className="font-body text-sm leading-5 text-on-primary/85 text-pretty">
              A warm neighborhood pet boutique offering thoughtfully selected nutrition,
              cozy comforts, calm grooming care, and in-house veterinary wellness.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={buildWhatsAppUrl(buildGeneralChatMessage())}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PAW & POSH on WhatsApp"
                className="w-9 h-9 rounded-full bg-on-primary/10 hover:bg-accent-gold hover:text-on-accent-gold flex items-center justify-center transition-colors"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                aria-label="PAW & POSH Story"
                className="w-9 h-9 rounded-full bg-on-primary/10 hover:bg-accent-gold hover:text-on-accent-gold flex items-center justify-center transition-colors"
              >
                <Bookmark className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_CONFIG.name}! I would like to connect with your team.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PAW & POSH Community"
                className="w-9 h-9 rounded-full bg-on-primary/10 hover:bg-accent-gold hover:text-on-accent-gold flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-base font-semibold text-warm-ivory">
              Visit &amp; Contact
            </h3>
            <p className="font-body text-sm leading-5 text-on-primary/85">
              {BUSINESS_CONFIG.addressLine1}
              <br />
              {BUSINESS_CONFIG.addressLine2}
            </p>
            <p className="font-body text-sm leading-5 text-on-primary/85">
              {BUSINESS_CONFIG.hours.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < BUSINESS_CONFIG.hours.length - 1 && <br />}
                </span>
              ))}
            </p>
            <p className="font-body text-sm leading-5 text-on-primary/85">
              <span className="tabular-nums">
                WhatsApp: {BUSINESS_CONFIG.whatsappDisplay}
              </span>
              <br />
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="hover:text-accent-gold transition-colors break-all"
              >
                {BUSINESS_CONFIG.email}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <h3 className="font-title text-base font-semibold text-warm-ivory">Pages</h3>
              <ul className="flex flex-col gap-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop', 'All')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    Shop
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    Contact &amp; Booking
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-title text-base font-semibold text-warm-ivory">
                Categories
              </h3>
              <ul className="flex flex-col gap-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop', 'Dogs')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    Dog Essentials
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop', 'Cats')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    Cat Essentials
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop', 'Food & Treats')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    Food &amp; Treats
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop', 'Beds')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    Beds &amp; Comfort
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('shop', 'Grooming')}
                    className="font-body text-sm text-on-primary/85 hover:text-accent-gold transition-colors"
                  >
                    Grooming Care
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-base font-semibold text-warm-ivory">Newsletter</h3>
            <p className="font-body text-sm text-on-primary/85 text-balance">
              Seasonal treats, adoption days, and care tips.
            </p>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 mt-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                maxLength={120}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                }}
                placeholder="you@example.com"
                className="w-full rounded-full px-4 py-2.5 bg-surface-card text-on-surface-card placeholder:text-on-surface-muted border border-outline focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full px-4 py-2.5 bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-warm-ivory transition-colors"
              >
                Join the Pack
              </button>
              {emailError && (
                <p role="alert" className="font-body text-xs text-accent-gold pt-1">
                  {emailError}
                </p>
              )}
              {subscribed && (
                <p className="font-body text-xs text-accent-gold pt-1">
                  Welcome to PAW &amp; POSH! Check your inbox for a 10% boutique treat.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-on-primary/75">
          <p className="font-body text-sm">
            © 2026 {BUSINESS_CONFIG.name} Boutique. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('contact', undefined, 'faq')}
              className="font-body text-sm hover:text-accent-gold transition-colors"
            >
              Shipping &amp; Returns
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact', undefined, 'booking')}
              className="font-body text-sm hover:text-accent-gold transition-colors"
            >
              Grooming &amp; Vet Booking
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
