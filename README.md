# Dial Calibre Storefront

The customer-facing storefront for Dial Calibre, an online destination for curated watches. It is built with Next.js and connects to the Dial Calibre commerce backend powered by Medusa.

## Features

- Browse watches, collections, brands, and new arrivals
- Search and filter the catalog
- View product details, pricing, images, and watch information
- Manage a cart and complete checkout
- Register, sign in, manage account details and addresses, and view orders
- Save products to a wishlist, including guest-to-account wishlist syncing
- Book an in-person watch appointment
- Responsive pages for delivery, returns, privacy, FAQs, and store information

## Tech stack

- Next.js 15 and React 19 with TypeScript
- Medusa JS SDK for commerce APIs
- Tailwind CSS, Headless UI, Radix UI, and Lucide icons
- Stripe Elements for card payment flows supported by the backend

## Requirements

- Node.js 20 or newer
- npm
- A running Dial Calibre Medusa backend and a publishable API key

## Local development

From this directory, install dependencies:

```bash
npm install
```

Create `.env.local` with the storefront configuration:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:8000
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=your_medusa_publishable_key
NEXT_PUBLIC_DEFAULT_REGION=pk
NEXT_PUBLIC_STRIPE_KEY=your_stripe_publishable_key
```

The Stripe key is needed when the configured checkout uses Stripe. Obtain the Medusa publishable key from the backend admin. Keep secret keys out of all `NEXT_PUBLIC_` variables; values with that prefix are sent to the browser.

Run the development server:

```bash
npm run dev
```

Open [http://localhost:8000](http://localhost:8000).

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js on port 8000 |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build on port 8000 |
| `npm run typecheck` | Run the TypeScript checker |
| `npm test` | Run the storefront production-fix checks |

## Related service

This storefront depends on the Dial Calibre Medusa backend for products, carts, checkout, customers, wishlists, and appointments. Start the backend separately and configure its store CORS to allow the storefront origin.
