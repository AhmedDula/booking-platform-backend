const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const path = require('path');

const corsOptions = require('./config/cors');
const { isProd } = require('./config/env');
const { apiLimiter } = require('./middlewares/rateLimiter');
const { errorMiddleware, notFoundMiddleware } = require('./middlewares/error.middleware');

const app = express();

// --- Core middleware ---
app.use(helmet());
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(isProd ? 'combined' : 'dev'));

// Static file serving is only needed if you're not using Cloudinary for
// everything; kept for local dev fallback / any locally-served assets.
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Rate limit all API routes
app.use('/api/v1', apiLimiter);

// --- Health check (verify server + DB boot before wiring real routes) ---
app.get('/api/v1/health', (req, res) => {
  res.json({ success: true, status: 'ok', timestamp: new Date().toISOString() });
});

// --- Feature routes are mounted here as each module is built ---
app.use('/api/v1/auth', require('./modules/auth/auth.routes'));
app.use('/api/v1/users', require('./modules/users/user.routes'));
app.use('/api/v1/properties', require('./modules/properties/property.routes'));
app.use('/api/v1/rooms', require('./modules/rooms/room.routes'));
app.use('/api/v1/bookings', require('./modules/bookings/booking.routes'));
app.use('/api/v1/reviews', require('./modules/reviews/review.routes'));
app.use('/api/v1/disputes', require('./modules/disputes/dispute.routes'));
app.use('/api/v1/admin', require('./modules/admin/admin.routes'));

// --- 404 + error handling (must be last) ---
app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
