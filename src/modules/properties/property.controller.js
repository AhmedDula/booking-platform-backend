const asyncHandler = require('../../middlewares/asyncHandler');
const propertyService = require('./property.service');

// GET /api/properties
exports.getProperties = asyncHandler(async (req, res) => {
  const { properties, meta } = await propertyService.listProperties(req.query);
  res.json({ success: true, data: properties, meta });
});

// GET /api/properties/:slug
exports.getPropertyBySlug = asyncHandler(async (req, res) => {
  const property = await propertyService.getBySlug(req.params.slug);
  res.json({ success: true, data: property });
});

// POST /api/properties  (admin/concierge)
exports.createProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.createProperty(req.body, req.user._id);
  res.status(201).json({ success: true, data: property });
});

// PUT /api/properties/:id  (admin/concierge)
exports.updateProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.updateProperty(req.params.id, req.body);
  res.json({ success: true, data: property });
});

// DELETE /api/properties/:id  (admin)
exports.deleteProperty = asyncHandler(async (req, res) => {
  await propertyService.deleteProperty(req.params.id);
  res.json({ success: true, message: 'Property removed' });
});

// POST /api/properties/:id/images  (admin/concierge) — uses upload.middleware
exports.uploadImages = asyncHandler(async (req, res) => {
  const imageUrls = (req.files || []).map((file) => file.path);
  const property = await propertyService.updateProperty(req.params.id, {
    $push: { images: { $each: imageUrls } },
  });
  res.json({ success: true, data: property });
});
