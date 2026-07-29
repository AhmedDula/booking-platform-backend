const asyncHandler = require('../../middlewares/asyncHandler');
const authService = require('./auth.service');
const cookieOptions = require('../../config/cookie');
const { toPublic } = require('../../utils/mapper');

// POST /api/auth/register
exports.register = asyncHandler(async (req, res) => {
  const { user, token } = await authService.register(req.body);
  res.cookie('token', token, cookieOptions);
  res.status(201).json({ success: true, data: user, token });
});

// POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
  const { user, token } = await authService.login(req.body);
  res.cookie('token', token, cookieOptions);
  res.json({ success: true, data: user, token });
});

// POST /api/auth/logout
exports.logout = asyncHandler(async (req, res) => {
  res.clearCookie('token', cookieOptions);
  res.json({ success: true, message: 'Logged out' });
});

// GET /api/auth/me
exports.getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: toPublic(req.user) });
});
