# Zivora Mart

This project is a starter scaffold for an e-commerce MVP (Zivora Mart) built with Next.js, Tailwind CSS, Firebase (Auth, Firestore, Storage) and Razorpay (sandbox).

What's included
- Next.js pages: index, shop, product, cart, checkout, auth, admin
- Admin UI to add/list/delete products using Firestore
- Razorpay server API (create-order) and client checkout example
- Firebase init template in lib/firebase.js

Security notes
- Do NOT commit secrets. Add server-side secrets to your hosting provider (Vercel, Firebase functions) as environment variables.
- Razorpay secret (RAZORPAY_KEY_SECRET) must only be available on the server — it's used in pages/api/razorpay/create-order and verify.
- For production, implement server-side order persistence and payment signature verification before fulfilling orders. Use Firebase Admin SDK (service account) in server functions to persist/verify securely.

Local setup
1. Install dependencies
   npm install

2. Copy env example and fill values
   cp .env.local.example .env.local
   - NEXT_PUBLIC_FIREBASE_* values from Firebase console
   - NEXT_PUBLIC_RAZORPAY_KEY_ID from Razorpay test keys
   - RAZORPAY_KEY_SECRET from Razorpay test keys (server only)

3. Start dev server
   npm run dev

Razorpay notes
- Use test keys to try the checkout flow. For verifying payment signature you must set RAZORPAY_KEY_SECRET on the server. The sample implements a basic signature check; for production persist orders and verify using server-side SDK or Firebase Admin.

Next steps
- Wire Firebase Storage for uploading product images from admin
- Add user authentication gating for admin routes
- Implement order persistence (server-side) and shipment workflow
- Implement search (Algolia/Elastic) for large catalogs

