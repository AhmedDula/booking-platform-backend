const asyncHandler = require('../../middlewares/asyncHandler');
const reviewService = require('./review.service');

// POST /api/reviews/:propertyId
exports.addReview = asyncHandler(async (req, res) => {
  const review = await reviewService.addReview(req.user._id, req.params.propertyId, req.body);
  res.status(201).json({ success: true, data: review });
});

// GET /api/reviews/:propertyId
exports.getReviews = asyncHandler(async (req, res) => {
  const reviews = await reviewService.getReviewsForProperty(req.params.propertyId);
  res.json({ success: true, data: reviews });
});

// DELETE /api/reviews/:id  (admin)
exports.deleteReview = asyncHandler(async (req, res) => {
  await reviewService.deleteReview(req.params.id);
  res.json({ success: true, message: 'Review removed' });
});
