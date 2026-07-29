const asyncHandler = require('../../middlewares/asyncHandler');
const bookingService = require('./booking.service');

// POST /api/bookings
exports.createBooking = asyncHandler(async (req, res) => {
  const idempotencyKey = req.headers['idempotency-key'];
  const booking = await bookingService.createBooking(req.user._id, req.body, idempotencyKey);
  res.status(201).json({ success: true, data: booking });
});

// GET /api/bookings/my
exports.getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await bookingService.getMyBookings(req.user._id);
  res.json({ success: true, data: bookings });
});

// GET /api/bookings  (admin)
exports.getAllBookings = asyncHandler(async (req, res) => {
  const bookings = await bookingService.getAllBookings();
  res.json({ success: true, data: bookings });
});

// GET /api/bookings/:id
exports.getBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.getById(req.params.id);
  res.json({ success: true, data: booking });
});

// PUT /api/bookings/:id/status  (admin)
exports.updateStatus = asyncHandler(async (req, res) => {
  const booking = await bookingService.updateStatus(req.params.id, req.body.status);
  res.json({ success: true, data: booking });
});

// PUT /api/bookings/:id/cancel  (user, own booking only)
exports.cancelBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.cancelBooking(req.params.id, req.user._id);
  res.json({ success: true, data: booking });
});
