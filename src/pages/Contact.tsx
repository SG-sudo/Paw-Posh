import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { BUSINESS_CONFIG } from '../config/business';
import { FAQ_ITEMS } from '../data/products';
import { buildGeneralChatMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface ContactProps {
  initialBookingTab?: 'grooming' | 'vet';
  selectedVetService?: string;
}

const FULL_ADDRESS = `${BUSINESS_CONFIG.addressLine1}, ${BUSINESS_CONFIG.addressLine2}`;
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
const MAP_DIRECTIONS_URL = `https://maps.google.com/?q=${encodeURIComponent(FULL_ADDRESS)}`;

export function Contact({
  initialBookingTab = 'grooming',
  selectedVetService,
}: ContactProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [petType, setPetType] = useState('Dog');
  const [petName, setPetName] = useState('');
  const [category, setCategory] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.trim();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setFormError('Please provide your full name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (cleanPhone) {
      const digits = cleanPhone.replace(/\D/g, '').length;
      if (!/^\+?[\d\s\-()]{7,20}$/.test(cleanPhone) || digits < 7 || digits > 15) {
        setFormError('Please enter a valid phone number (7 to 15 digits) or leave it blank.');
        return;
      }
    }
    setFormError('');
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setPetName('');
    setMessage('');
  };

  return (
    <div className="bg-surface">
      <section className="bg-surface-container border-b border-outline-subtle py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-3">
          <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
            Contact &amp; Booking
          </span>
          <h1 className="font-display text-4xl md:text-[44px] md:leading-[52px] font-semibold text-on-surface-container text-balance">
            Visit, Ask, or Book an Appointment
          </h1>
          <p className="font-body text-base text-on-surface-muted max-w-2xl">
            Reach out about products, reserve a calm grooming session, or schedule an
            in-house veterinary wellness visit directly via WhatsApp.
          </p>
        </div>
      </section>

      {/* Store Info + Contact Form (aligned height) + Full-Width Embedded Map */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-surface-card rounded-2xl p-6 md:p-8 border border-outline-subtle shadow-sm flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-title text-base font-semibold text-on-surface-card">
                      Boutique Address
                    </h2>
                    <p className="font-body text-sm text-on-surface-muted mt-1">
                      {BUSINESS_CONFIG.addressLine1}
                      <br />
                      {BUSINESS_CONFIG.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-5 border-t border-outline-subtle">
                  <span className="w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-2">
                    <div>
                      <h2 className="font-title text-base font-semibold text-on-surface-card">
                        Boutique &amp; Grooming Hours
                      </h2>
                      <ul className="font-body text-sm text-on-surface-muted mt-1 space-y-0.5">
                        {BUSINESS_CONFIG.hours.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-title text-sm font-semibold text-primary">
                        Veterinary Suite Hours
                      </h3>
                      <ul className="font-body text-xs text-on-surface-muted mt-0.5 space-y-0.5">
                        {BUSINESS_CONFIG.vetClinicHours.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-5 border-t border-outline-subtle">
                  <span className="w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-title text-base font-semibold text-on-surface-card">
                      Phone &amp; WhatsApp
                    </h2>
                    <p className="font-body text-sm text-on-surface-muted mt-1 tabular-nums">
                      {BUSINESS_CONFIG.whatsappDisplay}
                    </p>
                    <a
                      href={buildWhatsAppUrl(buildGeneralChatMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1.5 font-label text-xs font-semibold text-primary hover:underline"
                    >
                      Chat directly on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-5 border-t border-outline-subtle">
                  <span className="w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-title text-base font-semibold text-on-surface-card">
                      Email
                    </h2>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.email}`}
                      className="font-body text-sm text-on-surface-muted hover:text-primary transition-colors mt-1 inline-block break-all"
                    >
                      {BUSINESS_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface-card rounded-2xl p-6 md:p-8 border border-outline-subtle shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="font-headline text-2xl font-semibold text-on-surface-card mb-2">
                  Send a Message
                </h2>
                <p className="font-body text-sm text-on-surface-muted mb-6">
                  Our boutique team responds within one business day.
                </p>

                {submitted ? (
                  <div className="p-6 rounded-xl bg-surface-container border border-primary/30 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-primary font-title text-base font-semibold">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      Message Received
                    </div>
                    <p className="font-body text-sm text-on-surface-card">
                      Thank you for reaching out to PAW &amp; POSH! We will get back to
                      you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="self-start mt-2 font-label text-xs font-semibold text-primary hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
                        Full Name *
                        <input
                          type="text"
                          required
                          maxLength={100}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Sohini Chatterjee"
                          className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        />
                      </label>
                      <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
                        Email Address *
                        <input
                          type="email"
                          required
                          maxLength={120}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
                        Phone Number
                        <input
                          type="tel"
                          maxLength={20}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Optional contact number"
                          className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        />
                      </label>
                      <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
                        Pet Type
                        <select
                          value={petType}
                          onChange={(e) => setPetType(e.target.value)}
                          className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        >
                          <option value="Dog">Dog</option>
                          <option value="Cat">Cat</option>
                          <option value="Other">Other</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
                        Pet Name
                        <input
                          type="text"
                          maxLength={80}
                          value={petName}
                          onChange={(e) => setPetName(e.target.value)}
                          placeholder="Mishti"
                          className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        />
                      </label>
                    </div>

                    <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
                      Inquiry Category
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      >
                        <option>General Inquiry</option>
                        <option>Product Recommendation</option>
                        <option>Grooming Studio Question</option>
                        <option>Veterinary Care Question</option>
                        <option>Nutrition Advice</option>
                        <option>Order or Local Delivery</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
                      Message *
                      <textarea
                        rows={5}
                        required
                        maxLength={1000}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your pet or how we can help..."
                        className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      />
                    </label>

                    {formError && (
                      <p role="alert" className="font-body text-sm text-error font-medium">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="self-start px-8 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="bg-surface-card rounded-2xl border border-outline-subtle shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-outline-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  Find Us on the Map
                </span>
                <p className="font-headline text-xl font-semibold text-on-surface-card">
                  {FULL_ADDRESS}
                </p>
              </div>
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-hover transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="w-full h-[320px] md:h-[380px] bg-surface-container">
              <iframe
                title={`Map location for PAW & POSH at ${FULL_ADDRESS}`}
                src={MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-scripts allow-same-origin allow-popups"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grooming & Veterinary Booking via WhatsApp */}
      <section
        id="booking"
        className="py-12 md:py-20 bg-surface-container border-y border-outline-subtle"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <BookingForm
            key={`${initialBookingTab}-${selectedVetService ?? 'default'}`}
            initialTab={initialBookingTab}
            selectedVetService={selectedVetService}
          />
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-12 md:py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
              Helpful Details
            </span>
            <h2 className="font-headline text-3xl font-semibold text-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-surface-card rounded-2xl border border-outline-subtle overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-title text-base font-semibold text-on-surface-card hover:text-primary transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-primary' : 'text-on-surface-muted'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 font-body text-sm leading-6 text-on-surface-muted border-t border-outline-subtle">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
