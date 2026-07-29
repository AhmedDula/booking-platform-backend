require('dotenv').config();

// Fail fast on boot if a required variable is missing, instead of failing
// deep inside a controller at request time.
const required = ['MONGO_URI', 'JWT_SECRET'];

const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
}

module.exports = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,

  mongoUri: process.env.MONGO_URI,
 
   saltRounds : Number(process.env.SALT_ROUNDS),

  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',

  cookieSecret: process.env.COOKIE_SECRET || 'dev_cookie_secret',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:4200',

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },

  isProd: process.env.NODE_ENV === 'production',
};
