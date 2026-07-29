const asyncHandler = require('../../middlewares/asyncHandler');
const userService = require('./user.service');
const { toPublic } = require('../../utils/mapper');

// GET /api/users/me
exports.getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: toPublic(req.user) });
});

// PUT /api/users/me
exports.updateMe = asyncHandler(async (req, res) => {
  const updated = await userService.updateProfile(req.user._id, req.body);
  res.json({ success: true, data: updated });
});

// GET /api/users  (admin)
exports.getUsers = asyncHandler(async (req, res) => {
  const { page, limit } = req.query;
  const result = await userService.listUsers({ page, limit });
  res.json({ success: true, ...result });
});

// PATCH /api/users/:id/status  (admin)
exports.setActiveStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;
  const updated = await userService.setActiveStatus(req.params.id, isActive);
  res.json({ success: true, data: updated });
});
