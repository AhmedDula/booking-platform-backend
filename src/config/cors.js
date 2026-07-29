const { clientUrl } = require('./env');

// Support a comma-separated list in CLIENT_URL for staging + prod + local dev
const allowedOrigins = clientUrl.split(',').map((origin) => origin.trim());

const corsOptions = {
  origin: (origin, callback) => {
    // Allow non-browser tools (curl/Postman) which send no origin header
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
};

module.exports = corsOptions;
