const { isProd } = require('./env');

// Reused wherever we set the auth cookie, so options stay consistent
const cookieOptions = {
  httpOnly: true,
  secure: isProd, // requires HTTPS in production
  sameSite: isProd ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

module.exports = cookieOptions;
