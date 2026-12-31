# BecheDaw Web (`bechedaw`)

Next.js (App Router) frontend for **BecheDaw**, a multi-vendor e-commerce marketplace where buyers can shop, sellers can manage listings and orders, and admins can oversee the platform.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, React 19, React Compiler)
- **Styling:** Tailwind CSS v4, shadcn/ui, Base UI, Lucide icons
- **Authentication:** Better Auth (`better-auth` + `@better-auth/mongo-adapter`)
- **AI Assistant:** Google Gemini (`gemini-3.5-flash-lite`) via `/api/chat`
- **Image Uploads:** ImgBB API

## Features

- **Storefront & Discovery:** Daraz-style homepage with category sidebar, banner carousel, flash sale countdown, category directory (`/categories`), search & filter catalog (`/products`), product details & buyer reviews (`/products/[id]`), About Us (`/about`), and Contact (`/contact`).
- **Shopping & Checkout:** Persistent shopping cart (`/cart`) and wishlist (`/wishlist`), supporting both **Stripe Checkout** and **Cash on Delivery (COD)**.
- **Role-Based Dashboards:**
  - **Buyer (`/dashboard/customer`):** Overview, order tracking, Stripe payment checkout, and payment history.
  - **Seller (`/dashboard/seller`):** Overview, add product, manage listings (pause/activate/edit/delete), incoming orders, and active shipments.
  - **Admin (`/dashboard/admin`):** Overview, user role management, product approval/moderation, order management, and transaction history.
- **BecheDaw AI Chatbot:** Floating Gemini-powered shopping assistant with live catalog awareness.

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```env
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
MONGO_CLIENT_URI=your_mongodb_connection_string
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
GEMINI_API_KEY=your_gemini_api_key
```

## Local Development

```bash
npm install
npm run dev
```

Available scripts:
- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm start` — Start production server
- `npm run lint` — Run ESLint

## Key Routes

- `/` — Marketplace homepage
- `/products` — Browse, search, filter, and sort listings
- `/products/[id]` — Product detail, buy/cart actions, and reviews
- `/categories` — All marketplace categories with live item counts
- `/cart` & `/wishlist` — Shopping cart and saved items
- `/about` & `/contact` — About BecheDaw and Contact page
- `/signin` & `/signup` — Login and Buyer/Seller registration
- `/dashboard` — Role-based redirect to Buyer, Seller, or Admin dashboard
- `/api/auth/[...all]` — Better Auth handler
- `/api/chat` — Gemini AI chatbot endpoint

## Vercel Deployment

1. Set the Vercel **Root Directory** to `web`.
2. Add all required environment variables in Vercel Project Settings (`BETTER_AUTH_URL` set to your deployed `web` URL, and `NEXT_PUBLIC_API_URL` set to your deployed `app` backend URL).
3. Ensure MongoDB Atlas Network Access allows connections from Vercel.
