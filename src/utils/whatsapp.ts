import { BUSINESS_CONFIG, formatINR } from '../config/business';

export interface WhatsAppOrderItem {
  name: string;
  qty: number;
  price: number;
  variant?: string;
}

export interface GroomingBookingPayload {
  customerName: string;
  petName: string;
  petType: string;
  breed: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

export interface VetBookingPayload {
  customerName: string;
  petName: string;
  petType: string;
  breed: string;
  age: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

const MAX_WHATSAPP_MESSAGE_LENGTH = 2000;
const SAFE_PHONE_PATTERN = /^\+?\d{7,15}$/;

/**
 * Strips non-printable ASCII control characters (keeping newlines)
 * and caps length so outbound WhatsApp links stay well-formed and safe.
 */
function sanitizeMessageText(value: string, maxLength = 300): string {
  return value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Generates an official WhatsApp click-to-chat URL:
 * https://wa.me/+918777732806?text=ENCODED_MESSAGE
 */
export function buildWhatsAppUrl(message: string): string {
  const configuredPhone = BUSINESS_CONFIG.whatsappNumber.replace(/\s+/g, '');
  const safePhone = SAFE_PHONE_PATTERN.test(configuredPhone)
    ? configuredPhone
    : '';
  const safeMessage = sanitizeMessageText(message, MAX_WHATSAPP_MESSAGE_LENGTH);
  if (!safePhone) {
    return `https://wa.me/?text=${encodeURIComponent(safeMessage)}`;
  }
  return `https://wa.me/${safePhone}?text=${encodeURIComponent(safeMessage)}`;
}

export function buildGeneralChatMessage(): string {
  return `Hello ${BUSINESS_CONFIG.name}! 🐾 I would like to chat with your boutique team.`;
}

export function buildProductInquiryMessage(
  productName: string,
  price: number,
  variant?: string,
): string {
  const safeName = sanitizeMessageText(productName, 120);
  const safeVariant = variant ? sanitizeMessageText(variant, 80) : '';
  const optionLabel = safeVariant ? ` (${safeVariant})` : '';
  const safePrice = Number.isFinite(price) && price >= 0 ? price : 0;
  return `Hello ${BUSINESS_CONFIG.name}! 🐾\n\nI would like to ask about:\nProduct — ${safeName}${optionLabel}\nPrice — ${formatINR(safePrice)}\n\nPlease share availability and details. Thank you!`;
}

export function buildOrderMessage(params: {
  orderId?: string;
  customerName?: string;
  email?: string;
  phone?: string;
  deliveryAddress?: string;
  items: WhatsAppOrderItem[];
  subtotal: number;
  deliveryFee?: number;
  total?: number;
  paymentMethod?: string;
  utrNumber?: string;
}): string {
  const lines = params.items.slice(0, 50).map((item) => {
    const safeName = sanitizeMessageText(item.name, 120);
    const safeVariant = item.variant ? ` (${sanitizeMessageText(item.variant, 60)})` : '';
    const safeQty = Math.min(99, Math.max(1, Math.floor(Number(item.qty) || 1)));
    const safePrice = Number.isFinite(item.price) && item.price >= 0 ? item.price : 0;
    const lineTotal = formatINR(safePrice * safeQty);
    return `- ${safeName}${safeVariant} x${safeQty} @ ${formatINR(safePrice)} = ${lineTotal}`;
  });

  const safeOrderId = sanitizeMessageText(params.orderId || '', 32);
  const safeCustomerName = sanitizeMessageText(params.customerName || '', 100);
  const safeEmail = sanitizeMessageText(params.email || '', 120);
  const safePhone = sanitizeMessageText(params.phone || '', 24);
  const safeAddress = sanitizeMessageText(params.deliveryAddress || '', 240);
  const safePaymentMethod = sanitizeMessageText(params.paymentMethod || '', 60);
  const safeUtr = sanitizeMessageText(params.utrNumber || '', 40);
  const safeSubtotal =
    Number.isFinite(params.subtotal) && params.subtotal >= 0 ? params.subtotal : 0;
  const safeDeliveryFee =
    typeof params.deliveryFee === 'number' && Number.isFinite(params.deliveryFee) && params.deliveryFee >= 0
      ? params.deliveryFee
      : undefined;
  const safeTotal =
    typeof params.total === 'number' && Number.isFinite(params.total) && params.total >= 0
      ? params.total
      : undefined;

  const parts = [
    `Hello ${BUSINESS_CONFIG.name}! 🐾`,
    '',
    safeOrderId
      ? `I have placed an order (${safeOrderId}):`
      : 'I would like to place an order:',
    '',
    `Customer Name — ${safeCustomerName || 'Not provided'}`,
  ];

  if (safePhone) {
    parts.push(`Phone — ${safePhone}`);
  }
  if (safeEmail) {
    parts.push(`Email — ${safeEmail}`);
  }

  parts.push('', ...lines, '', `Subtotal — ${formatINR(safeSubtotal)}`);

  if (safeDeliveryFee !== undefined) {
    parts.push(
      `Local Delivery — ${safeDeliveryFee === 0 ? 'Free' : formatINR(safeDeliveryFee)}`,
    );
  }
  if (safeTotal !== undefined) {
    parts.push(`Total Payable — ${formatINR(safeTotal)}`);
  }
  if (safeAddress) {
    parts.push(`Delivery Address — ${safeAddress}`);
  }
  if (safePaymentMethod) {
    parts.push(`Payment Method — ${safePaymentMethod}`);
  }
  if (safeUtr) {
    parts.push(`UPI UTR / Transaction ID — ${safeUtr}`);
  }

  parts.push(
    '',
    safeUtr
      ? 'I am sharing my payment screenshot as well. Please verify and confirm my order. Thank you!'
      : 'Please confirm availability and next steps. Thank you!',
  );
  return parts.join('\n');
}

export function buildGroomingBookingMessage(data: GroomingBookingPayload): string {
  return [
    `Hello ${BUSINESS_CONFIG.name}! 🐾`,
    '',
    'I would like to book a grooming appointment.',
    '',
    `Customer Name — ${sanitizeMessageText(data.customerName, 100)}`,
    `Pet Name — ${sanitizeMessageText(data.petName, 80)}`,
    `Pet Type — ${sanitizeMessageText(data.petType, 40)}`,
    `Breed — ${sanitizeMessageText(data.breed, 80)}`,
    `Service — ${sanitizeMessageText(data.service, 100)}`,
    `Date — ${sanitizeMessageText(data.date, 20)}`,
    `Time — ${sanitizeMessageText(data.time, 20)}`,
    `Notes — ${sanitizeMessageText(data.notes, 300) || 'None'}`,
    '',
    'Please confirm availability. Thank you!',
  ].join('\n');
}

export function buildVetBookingMessage(data: VetBookingPayload): string {
  return [
    `Hello ${BUSINESS_CONFIG.name}! 🐾`,
    '',
    'I would like to book a veterinary service appointment.',
    '',
    `Customer Name — ${sanitizeMessageText(data.customerName, 100)}`,
    `Pet Name — ${sanitizeMessageText(data.petName, 80)}`,
    `Pet Type — ${sanitizeMessageText(data.petType, 40)}`,
    `Breed — ${sanitizeMessageText(data.breed, 80)}`,
    `Age — ${sanitizeMessageText(data.age, 40) || 'Not specified'}`,
    `Vet Service — ${sanitizeMessageText(data.service, 100)}`,
    `Preferred Date — ${sanitizeMessageText(data.date, 20)}`,
    `Preferred Time — ${sanitizeMessageText(data.time, 20)}`,
    `Symptoms / Notes — ${sanitizeMessageText(data.notes, 300) || 'Routine visit'}`,
    '',
    'Please confirm appointment availability with your veterinarian. Thank you!',
  ].join('\n');
}
