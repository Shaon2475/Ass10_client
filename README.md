# PixelMart Client

**Purpose:** The web app for PixelMart, a multi-vendor digital marketplace where creators sell templates, UI kits, code, graphics and e-books, and buyers discover, purchase and securely download them.

**Live URL:** _add after deploy_ · **Server repo:** _add_ · **Admin login:** _email / password (add for submission)_

## Key features
Hero search with asset previews · server-side search/filter/sort/pagination · product details, cart and checkout (Stripe) · verified reviews · wishlist and comparison · coupons · seller applications and verification badge · update notifications · role-based Buyer/Seller/Admin dashboards with charts · AI product finder · loading, error, 404 and unauthorized pages · responsive UI with Framer Motion animations.

## Authentication
Better Auth + MongoDB adapter (email/password and Google). `role` and `status` are server-controlled fields (`input: false`). The JWT plugin issues tokens that the Express API verifies through JWKS; `/api/server/*` is a Next rewrite to the API.

## npm packages
next, react, react-dom, better-auth, mongodb, framer-motion, recharts, sonner, lucide-react, tailwindcss, daisyui, postcss, autoprefixer

## Run
`cp .env.example .env.local && npm i && npm run dev` (env keys are listed in `.env.example`; never commit real keys)
