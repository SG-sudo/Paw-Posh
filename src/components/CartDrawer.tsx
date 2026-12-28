import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Download, Minus, Plus, QrCode, ShoppingBag, Trash2, X } from 'lucide-react';
import { BUSINESS_CONFIG, formatINR } from '../config/business';
import type { CartItem } from '../data/products';
import { buildOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { BoutiqueImage } from './BoutiqueImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number, variant?: string) => void;
  onRemoveItem: (id: string, variant?: string) => void;
  onClearCart: () => void;
  onBrowseShop: () => void;
}

interface OrderConfirmation {
  orderId: string;
  customerName: string;
  total: number;
  itemCount: number;
  utrNumber?: string;
  method: 'upi' | 'whatsapp';
  waConfirmUrl: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGIT_PATTERN = /^\+?[\d\s\-()]{7,20}$/;
const UTR_PATTERN = /^[A-Za-z0-9]{8,22}$/;

function generateOrderId(): string {
  try {
    const buffer = new Uint32Array(1);
    crypto.getRandomValues(buffer);
    return `PP-${1000 + (buffer[0] % 9000)}`;
  } catch {
    return `PP-${1000 + (Date.now() % 9000)}`;
  }
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.03 2a9.96 9.96 0 0 0-8.49 15.17L2 22l4.97-1.5A9.96 9.96 0 1 0 12.03 2Zm5.8 14.12c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseShop,
}: CartDrawerProps) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [showWaReview, setShowWaReview] = useState(false);
  const [waCustomerName, setWaCustomerName] = useState('');
  const [waAddress, setWaAddress] = useState('');
  const [waMessage, setWaMessage] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const deliveryFee =
    items.length === 0 || subtotal >= BUSINESS_CONFIG.freeDeliveryThreshold
      ? 0
      : BUSINESS_CONFIG.localDeliveryFee;
  const totalPayable = subtotal + deliveryFee;
  const remainingForFreeDelivery = Math.max(
    0,
    BUSINESS_CONFIG.freeDeliveryThreshold - subtotal,
  );
  const progressPct = Math.min(
    100,
    (subtotal / BUSINESS_CONFIG.freeDeliveryThreshold) * 100,
  );

  useEffect(() => {
    if (!open) {
      setShowCheckout(false);
      setShowWaReview(false);
      setCheckoutError('');
      setConfirmation(null);
      setName('');
      setEmail('');
      setPhone('');
      setAddress('');
      setUtrNumber('');
      setWaCustomerName('');
      setWaAddress('');
      setWaMessage('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (items.length === 0) {
      setShowCheckout(false);
      setShowWaReview(false);
      setCheckoutError('');
    }
  }, [items.length]);

  useEffect(() => {
    if (showWaReview && items.length > 0) {
      setWaMessage(
        buildOrderMessage({
          customerName: waCustomerName,
          deliveryAddress: waAddress,
          items,
          subtotal,
        }),
      );
    }
  }, [showWaReview, waCustomerName, waAddress, items, subtotal]);

  if (!open) return null;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();
    const cleanUtr = utrNumber.trim();

    if (!cleanName || !cleanEmail || !cleanPhone || !cleanAddress || !cleanUtr) {
      setCheckoutError(
        'Please complete your delivery details and enter the UPI UTR / Transaction ID after paying.',
      );
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setCheckoutError('Please enter a valid email address.');
      return;
    }
    const digitCount = cleanPhone.replace(/\D/g, '').length;
    if (!PHONE_DIGIT_PATTERN.test(cleanPhone) || digitCount < 7 || digitCount > 15) {
      setCheckoutError('Please enter a valid phone number (7 to 15 digits).');
      return;
    }
    if (!UTR_PATTERN.test(cleanUtr)) {
      setCheckoutError(
        'Please enter a valid UPI UTR / Transaction ID (8 to 22 letters or digits).',
      );
      return;
    }

    const orderId = generateOrderId();
    const confirmMessage = buildOrderMessage({
      orderId,
      customerName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      deliveryAddress: cleanAddress,
      items,
      subtotal,
      deliveryFee,
      total: totalPayable,
      paymentMethod: 'UPI QR Code',
      utrNumber: cleanUtr,
    });

    setCheckoutError('');
    setConfirmation({
      orderId,
      customerName: cleanName,
      total: totalPayable,
      itemCount: totalCount,
      utrNumber: cleanUtr,
      method: 'upi',
      waConfirmUrl: buildWhatsAppUrl(confirmMessage),
    });
    onClearCart();
    setShowCheckout(false);
    setShowWaReview(false);
    setName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setUtrNumber('');
  };

  const handleWhatsAppOrderClick = () => {
    const orderId = generateOrderId();
    const messageToSend =
      waMessage.trim() ||
      buildOrderMessage({
        customerName: waCustomerName,
        deliveryAddress: waAddress,
        items,
        subtotal,
      });
    const waUrl = buildWhatsAppUrl(messageToSend);

    setConfirmation({
      orderId,
      customerName: waCustomerName.trim() || 'Guest',
      total: subtotal,
      itemCount: totalCount,
      method: 'whatsapp',
      waConfirmUrl: waUrl,
    });
    onClearCart();
    setShowCheckout(false);
    setShowWaReview(false);
    setWaCustomerName('');
    setWaAddress('');
    setWaMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-dark-charcoal/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface-card text-on-surface-card h-full flex flex-col shadow-xl border-l border-outline-subtle">
        <div className="p-6 border-b border-outline-subtle flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-headline text-[22px] leading-7 font-semibold text-on-surface-card"
            >
              Your Boutique Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full bg-surface-container text-on-surface-container hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="px-6 py-3 bg-surface border-b border-outline-subtle">
            <div className="flex items-center justify-between text-xs font-medium text-on-surface-muted mb-1.5">
              <span>
                {remainingForFreeDelivery > 0
                  ? `Add ${formatINR(remainingForFreeDelivery)} more for free local delivery`
                  : 'Complimentary local delivery unlocked'}
              </span>
              <span className="tabular-nums">{Math.round(progressPct)}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-surface-container overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center gap-3">
              {confirmation ? (
                <div className="w-full p-5 rounded-xl bg-surface-container text-left border border-primary/40 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-primary font-title text-base font-semibold">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    Order #{confirmation.orderId} Submitted
                  </div>
                  <p className="font-body text-sm text-on-surface-card">
                    Thank you, {confirmation.customerName}! Your order of{' '}
                    <span className="tabular-nums font-semibold">
                      {confirmation.itemCount} item{confirmation.itemCount === 1 ? '' : 's'}
                    </span>{' '}
                    (
                    <span className="tabular-nums font-semibold">
                      {formatINR(confirmation.total)}
                    </span>
                    )
                    {confirmation.utrNumber ? (
                      <>
                        {' '}
                        with UPI Ref{' '}
                        <span className="font-semibold break-all">
                          {confirmation.utrNumber}
                        </span>
                      </>
                    ) : null}{' '}
                    has been recorded and your bag has been cleared.
                  </p>
                  <p className="font-body text-xs text-on-surface-muted">
                    {confirmation.method === 'upi'
                      ? 'Send your payment confirmation & screenshot on WhatsApp so our boutique team can verify your UPI payment and confirm dispatch.'
                      : 'Orders sent via WhatsApp are confirmed once our boutique team responds with availability.'}
                  </p>
                  <a
                    href={confirmation.waConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                    {confirmation.method === 'upi'
                      ? 'Send Payment Proof on WhatsApp'
                      : 'Open WhatsApp Order Again'}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="w-full py-2 rounded-full border border-outline text-primary font-label text-xs font-semibold hover:bg-surface-card transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  <ShoppingBag
                    className="w-12 h-12 text-on-surface-muted/60 stroke-[1.5]"
                    aria-hidden="true"
                  />
                  <p className="font-body text-sm text-on-surface-muted">
                    Your boutique bag is empty.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
                  >
                    Explore the Shop
                  </button>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs">
                <span className="font-label font-semibold text-on-surface-muted uppercase tracking-wider tabular-nums">
                  {totalCount} item{totalCount === 1 ? '' : 's'} in bag
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="font-label font-semibold text-error hover:underline"
                >
                  Clear all
                </button>
              </div>
              {items.map((item) => (
              <div
                key={`${item.id}-${item.variant ?? 'default'}`}
                className="flex items-center gap-4 p-3 rounded-xl bg-surface border border-outline-subtle"
              >
                <BoutiqueImage
                  src={item.img}
                  alt={item.name}
                  className="w-16 h-16 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-title text-sm font-semibold text-on-surface truncate">
                    {item.name}
                  </p>
                  {item.variant && (
                    <p className="font-body text-xs text-on-surface-muted truncate">
                      {item.variant}
                    </p>
                  )}
                  <p className="font-body text-sm text-primary font-medium tabular-nums mt-0.5">
                    {formatINR(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1, item.variant)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="w-7 h-7 rounded-full bg-surface-container text-on-surface-container hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-label text-xs font-semibold tabular-nums min-w-[1.25rem] text-center">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      disabled={item.qty >= 99}
                      onClick={() => onUpdateQty(item.id, 1, item.variant)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="w-7 h-7 rounded-full bg-surface-container text-on-surface-container hover:bg-primary hover:text-on-primary disabled:opacity-40 flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id, item.variant)}
                  aria-label={`Remove ${item.name}`}
                  className="p-2 text-on-surface-muted hover:text-error transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              ))}
            </>
          )}
        </div>

        <div
          className={`p-6 border-t border-outline-subtle bg-surface flex flex-col gap-3 overflow-y-auto ${
            showCheckout ? 'max-h-[78vh]' : 'max-h-[60vh]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-title text-base font-semibold text-on-surface">
              Subtotal
            </span>
            <span className="font-headline text-[22px] leading-7 font-semibold text-primary tabular-nums">
              {formatINR(subtotal)}
            </span>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              setShowCheckout((prev) => !prev);
              setShowWaReview(false);
              setCheckoutError('');
              setConfirmation(null);
            }}
            className="w-full rounded-full py-3 bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover disabled:opacity-45 disabled:pointer-events-none transition-colors"
          >
            Proceed to Checkout
          </button>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              setShowWaReview((prev) => !prev);
              setShowCheckout(false);
            }}
            className="w-full rounded-full py-2.5 border border-primary text-primary bg-surface-card font-label text-sm font-semibold hover:bg-primary hover:text-on-primary disabled:opacity-45 disabled:pointer-events-none transition-colors inline-flex items-center justify-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
            Order via WhatsApp
          </button>

          {showWaReview && items.length > 0 && (
            <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-subtle">
              <p className="font-label text-xs font-semibold text-primary">
                Review WhatsApp Order Message
              </p>
              <input
                type="text"
                maxLength={100}
                value={waCustomerName}
                onChange={(e) => setWaCustomerName(e.target.value)}
                placeholder="Customer Name"
                className="w-full rounded-lg px-3 py-2 bg-surface-card border border-outline text-xs text-on-surface-card focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              <input
                type="text"
                maxLength={240}
                value={waAddress}
                onChange={(e) => setWaAddress(e.target.value)}
                placeholder="Delivery Address (optional)"
                className="w-full rounded-lg px-3 py-2 bg-surface-card border border-outline text-xs text-on-surface-card focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              <textarea
                rows={5}
                maxLength={1800}
                value={waMessage}
                onChange={(e) => {
                  setWaMessage(e.target.value);
                }}
                className="w-full rounded-lg px-3 py-2 bg-surface-card border border-outline text-xs text-on-surface-card focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              <p className="font-body text-xs text-on-surface-muted">
                Orders sent via WhatsApp are confirmed only after the shop responds.
              </p>
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppOrderClick}
                className="w-full text-center rounded-full py-2.5 bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors"
              >
                Send Order on WhatsApp
              </a>
            </div>
          )}

          {showCheckout && items.length > 0 && (
            <form
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="flex flex-col gap-3 pt-3 border-t border-outline-subtle"
            >
              <div className="rounded-xl bg-surface-container border border-outline-subtle p-3.5 flex flex-col items-center gap-2.5 text-center">
                <div className="flex items-center gap-1.5 text-primary font-label text-xs font-semibold uppercase tracking-wider">
                  <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Pay via UPI QR Code
                </div>
                <div className="w-full max-w-[210px] rounded-xl overflow-hidden bg-[#1b1b1b] border border-outline-subtle shadow-sm">
                  <img
                    src={BUSINESS_CONFIG.upiQrImage}
                    alt="PAW & POSH UPI QR Code — Scan to pay with any UPI app"
                    className="w-full h-auto object-contain block"
                  />
                </div>
                <div className="w-full text-xs font-body text-on-surface-card bg-surface-card rounded-lg border border-outline-subtle p-2.5 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-muted">Subtotal</span>
                    <span className="tabular-nums font-medium">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-muted">Local Delivery</span>
                    <span className="tabular-nums font-medium">
                      {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-outline-subtle font-semibold text-primary">
                    <span>Total to Pay</span>
                    <span className="tabular-nums text-sm">{formatINR(totalPayable)}</span>
                  </div>
                </div>
                <a
                  href={BUSINESS_CONFIG.upiQrImage}
                  download="PAW-POSH-UPI-QR.jpeg"
                  className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-primary hover:underline"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Save QR Code to Pay
                </a>
                <p className="font-body text-[11px] leading-4 text-on-surface-muted">
                  Scan using Google Pay, PhonePe, Paytm, or any UPI app, pay{' '}
                  <strong className="text-on-surface-card tabular-nums">
                    {formatINR(totalPayable)}
                  </strong>
                  , then enter your UTR / Transaction ID below.
                </p>
              </div>

              <input
                type="text"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-lg px-3 py-2 bg-surface-card border border-outline text-sm focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              <input
                type="email"
                required
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full rounded-lg px-3 py-2 bg-surface-card border border-outline text-sm focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              <input
                type="tel"
                required
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full rounded-lg px-3 py-2 bg-surface-card border border-outline text-sm focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              <input
                type="text"
                required
                maxLength={240}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Delivery Address"
                className="w-full rounded-lg px-3 py-2 bg-surface-card border border-outline text-sm focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              <input
                type="text"
                required
                maxLength={22}
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                placeholder="UPI UTR / Transaction ID (e.g. 12-digit ref)"
                className="w-full rounded-lg px-3 py-2 bg-surface-card border border-outline text-sm focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
              {checkoutError && (
                <p role="alert" className="font-body text-xs text-error font-medium">
                  {checkoutError}
                </p>
              )}
              <p className="font-body text-[11px] text-on-surface-muted">
                Orders are confirmed manually once our team verifies your UPI payment
                via WhatsApp.
              </p>
              <button
                type="submit"
                className="w-full rounded-full py-3 bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors"
              >
                Confirm UPI Payment &amp; Place Order
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
