const asyncHandler = require('../../middlewares/asyncHandler');
const roomService = require('./room.service');

// GET /api/rooms/property/:propertyId
exports.getRoomsForProperty = asyncHandler(async (req, res) => {
  const rooms = await roomService.listRoomsForProperty(req.params.propertyId);
  res.json({ success: true, data: rooms });
});

// GET /api/rooms/:id
exports.getRoom = asyncHandler(async (req, res) => {
  const room = await roomService.getById(req.params.id);
  res.json({ success: true, data: room });
});

// POST /api/rooms/property/:propertyId  (admin/concierge)
exports.createRoom = asyncHandler(async (req, res) => {
  const room = await roomService.createRoom(req.params.propertyId, req.body);
  res.status(201).json({ success: true, data: room });
});

// PUT /api/rooms/:id  (admin/concierge)
exports.updateRoom = asyncHandler(async (req, res) => {
  const room = await roomService.updateRoom(req.params.id, req.body);
  res.json({ success: true, data: room });
});

// DELETE /api/rooms/:id  (admin)
exports.deleteRoom = asyncHandler(async (req, res) => {
  await roomService.deleteRoom(req.params.id);
  res.json({ success: true, message: 'Room removed' });
});
