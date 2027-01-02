# Luxury Booking Platform — Backend

Node.js + Express + MongoDB API for a luxury property booking platform.
No payment processing in this phase (bookings are pending/confirmed by admin/concierge).

## Setup

```bash
npm install
cp .env.example .env   # fill in MONGO_URI, JWT_SECRET, Cloudinary keys, etc.
npm run dev            # nodemon, http://localhost:5000
```

## Modules (build/read order)
1. `config/` — env, db, cors, cookie, cloudinary
2. `constants/` — roles, propertyCategories, bookingStatus, disputeStatus, reviewStatus
3. `utils/` — ApiError, ApiFeatures, token, hash, mapper, pagination, priceCalculator, idempotency
4. `middlewares/` — asyncHandler, error.middleware, protect, allowTo, validate, rateLimiter, upload.middleware
5. `modules/auth`, `modules/users`, `modules/properties`, `modules/rooms`,
   `modules/bookings`, `modules/reviews`, `modules/disputes`, `modules/admin`

## Tests
```bash
npm test   # node:test unit suites in tests/ (no DB or env needed)
```

## Smoke test
```bash
curl http://localhost:5000/api/v1/health
```

## Notes
- Multer is v2.x with a custom Cloudinary storage engine (not `multer-storage-cloudinary`,
  which conflicts with Cloudinary v2's peer dependency).
- Idempotency-Key header is optional on `POST /api/v1/bookings` to guard against
  accidental double-submission.
- This backend was built and route-tested without a live MongoDB instance available in
  the build environment — test the full DB-backed flow locally before deploying:
  register → login → create property (admin) → book → cancel/complete → review → dispute.
