/**
 * Single centralized configuration for PAW & POSH business details.
 * Update whatsappNumber here to change every WhatsApp link across the site.
 */
export const BUSINESS_CONFIG = {
  name: 'PAW & POSH',
  tagline: 'Premium Pet Shop, Grooming Studio & Veterinary Care Boutique',
  /** Official WhatsApp click-to-chat number (include country code with +). */
  whatsappNumber: '+918777732806',
  /** Displayed contact label derived from the single WhatsApp configuration. */
  whatsappDisplay: '+91 87777 32806',
  email: 'leoalbiceleste2@gmail.com',
  addressLine1: '91/18, Bosepukur Road',
  addressLine2: 'Kasba, Kolkata-700042',
  hours: [
    'Tue–Sat: 9:00 AM – 6:30 PM',
    'Sun: 10:00 AM – 5:00 PM',
    'Mon: Closed',
  ],
  vetClinicHours: [
    'Tue–Sat: 10:00 AM – 6:00 PM',
    'Sun: 11:00 AM – 4:00 PM',
    'Mon: Emergency Callback Only',
  ],
  freeDeliveryThreshold: 1500,
  localDeliveryFee: 99,
  upiQrImage: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_20.14.12_26752da4.jpeg',
} as const;

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}
