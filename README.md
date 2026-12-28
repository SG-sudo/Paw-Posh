# PAW & POSH

Premium neighborhood pet shop, grooming studio, and in-house veterinary care boutique website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

> **Address:** 91/18, Bosepukur Road, Kasba, Kolkata-700042  
> **WhatsApp / Phone:** +91 87777 32806  
> **Email:** leoalbiceleste2@gmail.com

---

## Features

- **Home Page:** Cinematic hero banner, shop-by-category grid, best sellers, in-house veterinary services overview, brand benefits, pet lifestyle gallery, customer testimonials, and closing call-to-action.
- **Interactive Shop Catalog:** 12 curated products priced in Indian Rupees (`₹`) across *Dogs*, *Cats*, *Food & Treats*, *Toys*, *Beds*, and *Grooming*, with live search, category pills, price range filters, sorting (featured, price, rating), detailed product modal with variant selection, and **Ask on WhatsApp** product inquiry links.
- **About Page:** Brand story, care philosophy, boutique spaces (Kasba Treat Bar, Grooming Studio & Vet Suite), neighborhood care guides team (*Sweta Ghosh*, *Dr. Ananya Sen, DVM*, *Sourav Dasgupta*, *Debjani Roy*), and community adoption highlights.
- **Contact & Booking Page:** Store info and hours, validated contact inquiry form, embedded Google Map with directions link, tabbed **Grooming & Veterinary Appointment Booking** via WhatsApp (with past-date validation), and interactive FAQ accordion.
- **Shopping Cart Drawer & Checkout:**
  - Add/remove products, update quantities (capped at `99`), clear all items in one tap, and live navbar badge count.
  - Free local delivery progress bar (`₹1,500` threshold; flat `₹99` below `₹1,500`).
  - **Pay via UPI QR Code:** Displays the boutique's scannable/downloadable UPI QR code, itemized total payable, delivery details form, and validated **UPI UTR / Transaction ID** input. After submission, customers receive an Order ID and a pre-filled WhatsApp button to share payment proof for manual verification.
  - **Order via WhatsApp:** Generates an editable, pre-filled order message with customer details, items, quantities, prices, and subtotal.
  - Closing the cart drawer automatically clears the bag and resets open checkout/confirmation panels.
- **Centralized WhatsApp Integration:** Floating WhatsApp button across all pages and official click-to-chat links powered by a single configuration file (`src/config/business.ts`) and URL sanitizer (`src/utils/whatsapp.ts`).
- **Reliability & Security:** Catalog reconciliation for `localStorage` cart reads, sanitized and bounded WhatsApp links, consistent form validation with inline `role="alert"` feedback, sandboxed map embed, `ErrorBoundary` fallback screen, and baseline browser security meta tags.

## Brand Palette & Typography

- **Primary (Forest Green):** `#234B3A`
- **Background (Warm Ivory):** `#F8F4EC`
- **Secondary Surface (Soft Beige):** `#E9DFD0`
- **Accent (Muted Gold):** `#C9A24B`
- **Text (Charcoal):** `#222222`
- **Headings:** Playfair Display (serif)
- **Body:** DM Sans (sans-serif)

## Project Structure

```text
├── public/assets/aistudio/     # Attached UPI QR code asset
├── src/
│   ├── assets/images/          # Boutique, product, vet clinic & community imagery
│   ├── components/             # Navbar, Footer, CartDrawer, BookingForm, ProductCard, Modals, ErrorBoundary
│   ├── config/business.ts      # Centralized store details, WhatsApp number, delivery fees & QR image path
│   ├── data/products.ts        # Products, categories, vet services, gallery, reviews, FAQs & team members
│   ├── pages/                  # Home, Shop, About, Contact
│   ├── utils/whatsapp.ts       # Sanitized WhatsApp click-to-chat URL and message builders
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── index.html
```

## Configuration

Update store contact details, WhatsApp number, operating hours, delivery thresholds, or the UPI QR code path in one place:

- `src/config/business.ts`

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check the codebase
npm run lint

# Build for production
npm run build

# Preview the production build
npm run preview
```

## License

This project is intended for the **PAW & POSH** boutique website.
