import { ArrowRight, Clock, MessageCircle, Stethoscope } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { VET_CLINIC_IMAGE, VET_SERVICES } from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BoutiqueImage } from './BoutiqueImage';

interface VetServicesSectionProps {
  onBookVet: (serviceTitle?: string) => void;
}

export function VetServicesSection({ onBookVet }: VetServicesSectionProps) {
  const quickVetHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.name}! 🐾\n\nI would like to inquire about booking a veterinary appointment with Dr. Ananya Sen.\n\nPlease share available consultation times. Thank you!`,
  );

  return (
    <section
      id="vet-services"
      className="py-12 md:py-20 bg-surface border-t border-outline-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-5">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider inline-flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4" aria-hidden="true" />
              In-House Veterinary Care
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface text-balance">
              Calm, Boutique Veterinary Services
            </h2>
            <p className="font-body text-[15px] leading-6 text-on-surface-muted text-pretty">
              Inside our Kasba, Kolkata boutique, Dr. Ananya Sen offers fear-free
              preventive medicine, vaccinations, dental checks, and personalized nutrition
              advice—so routine visits feel warm, unhurried, and reassuring.
            </p>

            <div className="flex items-start gap-2.5 text-sm text-on-surface-muted bg-surface-container/70 rounded-xl p-4 border border-outline-subtle">
              <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-xs font-semibold text-on-surface-card uppercase tracking-wider">
                  Vet Suite Hours
                </span>
                {BUSINESS_CONFIG.vetClinicHours.map((line) => (
                  <span key={line} className="font-body text-xs text-on-surface-muted">
                    {line}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onBookVet()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
              >
                Book Vet Appointment
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={quickVetHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Chat Vet on WhatsApp
              </a>
            </div>
          </div>

          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-outline-subtle shadow-sm bg-surface-container">
            <BoutiqueImage
              src={VET_CLINIC_IMAGE}
              alt="Veterinarian gently examining a calm golden retriever in the sunlit PAW & POSH Vet Suite"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {VET_SERVICES.map((svc) => (
            <article
              key={svc.id}
              className="bg-surface-card rounded-2xl p-6 border border-outline-subtle shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-xs text-on-surface-muted font-medium">
                  <span>{svc.duration}</span>
                  <span className="font-semibold text-primary tabular-nums">
                    {svc.priceLabel}
                  </span>
                </div>
                <h3 className="font-headline text-xl font-semibold text-on-surface-card">
                  {svc.title}
                </h3>
                <p className="font-body text-sm leading-6 text-on-surface-muted">
                  {svc.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBookVet(svc.title)}
                className="self-start inline-flex items-center gap-1.5 font-label text-sm font-semibold text-primary hover:underline pt-2 border-t border-outline-subtle w-full"
              >
                Book on WhatsApp
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
