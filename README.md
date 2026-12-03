# LUX BANANI — perfume store (frontend demo)

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS 3 · Lucide React.
Frontend-only demonstration: no backend, database, payments or emails. Orders are simulated.
UI language: Serbian (as in the Google Stitch design).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript
npm run build && npm start   # production check
```
Requires Node 18.18+ (tested on Node 22).

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repo. Framework is auto-detected as Next.js.
3. Click **Deploy** (no environment variables needed).
Optional: set `NEXT_PUBLIC_SITE_URL` to your production URL for correct social/SEO metadata.

## Project structure
```
app/            routes: / /shop /men /women /product/[slug] /cart /checkout /order-confirmation /find-your-scent /contact
components/     Header, Footer, ProductCard, ProductGrid, ProductFilters, ProductCatalog, ProductDetails,
                AddToCartButton, QuantitySelector, CartItem, CartView, CheckoutForm, CheckoutView, OrderSummary,
                OrderConfirmation, ScentQuiz, ContactForm, NewsletterSection, CartToast
context/        CartContext.tsx (global cart, localStorage, hydration-safe)
data/           products.ts (ALL product data), quiz.ts, site.ts, labels.ts, images.ts
types/          product.ts, cart.ts
lib/            format, validation, recommend (quiz scoring), orderStore, styles
```

## Editing products
Edit only `data/products.ts` — add, change or remove objects in the `products` array. Pages, filters, the cart,
the quiz and static product routes all derive from it. Unisex products appear in both Men's and Women's pages.
Quiz tags (`family`, `intensity`, `occasions`, `personalities`) drive the recommendations.

## Images — important
Images are the Google Stitch `lh3.googleusercontent.com` URLs from the export (see `data/images.ts`). These links
may expire. Before going live: download them into `public/images/`, then replace the URLs in `data/images.ts`
with paths like `/images/sauvage.jpg`. `next.config.mjs` can then drop `remotePatterns`.

## Cart & checkout behaviour
- Cart persists in `localStorage` (key `lux-banani-cart-v1`); quantity limited to 1–10 per product.
- Checkout validates all fields; "Poruči (demo)" generates a random `LB-DEMO-XXXXXX` number.
- Only items, total and order number go to `sessionStorage` for the confirmation page; no personal data is stored or sent.

## Placeholders to replace
Phone and address in `data/site.ts`; social links in the same file point to the platforms' home pages.
