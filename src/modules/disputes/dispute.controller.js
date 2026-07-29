const asyncHandler = require('../../middlewares/asyncHandler');
const disputeService = require('./dispute.service');

// POST /api/disputes
exports.raiseDispute = asyncHandler(async (req, res) => {
  const dispute = await disputeService.raiseDispute(req.user._id, req.body);
  res.status(201).json({ success: true, data: dispute });
});

// GET /api/disputes/my
exports.getMyDisputes = asyncHandler(async (req, res) => {
  const disputes = await disputeService.getMyDisputes(req.user._id);
  res.json({ success: true, data: disputes });
});

// GET /api/disputes  (admin)
exports.getAllDisputes = asyncHandler(async (req, res) => {
  const disputes = await disputeService.getAllDisputes(req.query.status);
  res.json({ success: true, data: disputes });
});

// PUT /api/disputes/:id/review  (admin)
exports.setUnderReview = asyncHandler(async (req, res) => {
  const dispute = await disputeService.setUnderReview(req.params.id);
  res.json({ success: true, data: dispute });
});

// PUT /api/disputes/:id/resolve  (admin)
exports.resolveDispute = asyncHandler(async (req, res) => {
  const dispute = await disputeService.resolveDispute(req.params.id, req.user._id, req.body);
  res.json({ success: true, data: dispute });
});
