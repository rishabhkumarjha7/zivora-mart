# Zivora Mart

This project is a starter scaffold for an e-commerce MVP (Zivora Mart) built with Next.js, Tailwind CSS, Firebase (Auth, Firestore, Storage) and Razorpay (sandbox).

What's included
- Next.js pages: index, shop, product, cart, checkout, auth, admin
- Admin UI to add/list/delete products using Firestore (admin gating via `admins` collection)
- Image upload via API route to Firebase Storage
- Razorpay server API (create-order) and client checkout example with server-side signature verification
- Order persistence in Firestore (server-side) and user order history page
- Firebase init template in lib/firebase.js and firebase-admin helper in lib/firebase-admin.js
- SendGrid email notifications for order confirmation (optional — configure SENDGRID_API_KEY and SENDER_EMAIL)
- Algolia indexing (optional) for search (configure ALGOLIA_APP_ID, ALGOLIA_ADMIN_KEY, ALGOLIA_INDEX_NAME)

Security notes
- Do NOT commit secrets. Add server-side secrets to your hosting provider (Vercel, Firebase functions) as environment variables.
- Razorpay secret (RAZORPAY_KEY_SECRET) must only be available on the server — it's used in pages/api/razorpay/create-order and verify.
- Firebase Admin service account JSON must be stored securely (as FIREBASE_SERVICE_ACCOUNT environment variable) and not committed to the repo.
- Admin access is gated by an `admins` collection in Firestore. Add a document with ID = admin user's uid to grant admin access.

Local setup
1. Install dependencies
   npm install

2. Copy env example and fill values
   cp .env.local.example .env.local
   - NEXT_PUBLIC_FIREBASE_* values from Firebase console
   - NEXT_PUBLIC_RAZORPAY_KEY_ID from Razorpay test keys
   - RAZORPAY_KEY_SECRET from Razorpay test keys (server only)
   - FIREBASE_SERVICE_ACCOUNT: JSON string of firebase service account (keep this secret; set it on Vercel/hosting only)
   - OPTIONAL: SENDGRID_API_KEY and SENDER_EMAIL for email notifications
   - OPTIONAL: ALGOLIA_APP_ID, ALGOLIA_ADMIN_KEY, ALGOLIA_INDEX_NAME for search

3. Start dev server
   npm run dev

Razorpay notes
- Use test keys to try the checkout flow. For verifying payment signature you must set RAZORPAY_KEY_SECRET on the server. The sample implements a basic signature check; for production persist orders and verify using server-side SDK or Firebase Admin.

Algolia notes
- To enable search, create an Algolia application and set ALGOLIA_APP_ID, ALGOLIA_ADMIN_KEY and ALGOLIA_INDEX_NAME in your environment. Admins can index products from the admin UI (server-side indexing API).

SendGrid notes
- To enable order confirmation emails, set SENDGRID_API_KEY and SENDER_EMAIL in your server environment. The verify webhook will attempt to email the user if their account has an associated email.

Next steps
- Harden admin routes with server-side verification / custom claims
- Configure Firebase Storage bucket security and CORS as needed
- Integrate Algolia/Elastic search for large catalogs

