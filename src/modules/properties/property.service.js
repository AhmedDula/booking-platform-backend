const Property = require('./property.model');
const ApiError = require('../../utils/ApiError');
const ApiFeatures = require('../../utils/ApiFeatures');
const { buildPaginationMeta } = require('../../utils/pagination');

const slugify = (title) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const listProperties = async (queryString) => {
  const features = new ApiFeatures(Property.find({ isActive: true }), queryString)
    .filter()
    .search(['title', 'description', 'location.city', 'location.country'])
    .sort()
    .limitFields()
    .paginate();

  const [properties, total] = await Promise.all([
    features.query,
    features.countQuery(Property),
  ]);

  const page = Number(queryString.page) || 1;
  const limit = Number(queryString.limit) || 12;

  return { properties, meta: buildPaginationMeta({ total, page, limit }) };
};

const getBySlug = async (slug) => {
  const property = await Property.findOne({ slug, isActive: true }).populate(
    'owner',
    'name avatar'
  );
  if (!property) throw ApiError.notFound('Property not found');
  return property;
};

const getById = async (id) => {
  const property = await Property.findById(id);
  if (!property) throw ApiError.notFound('Property not found');
  return property;
};

const createProperty = async (data, ownerId) => {
  const baseSlug = slugify(data.title);
  let slug = baseSlug;
  let suffix = 1;
  // Ensure slug uniqueness without relying on a DB error round-trip
  while (await Property.exists({ slug })) {
    slug = `${baseSlug}-${suffix++}`;
  }

  return Property.create({ ...data, slug, owner: ownerId });
};

const updateProperty = async (id, updates) => {
  const property = await Property.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  if (!property) throw ApiError.notFound('Property not found');
  return property;
};

const deleteProperty = async (id) => {
  const property = await Property.findByIdAndDelete(id);
  if (!property) throw ApiError.notFound('Property not found');
  return property;
};

module.exports = {
  listProperties,
  getBySlug,
  getById,
  createProperty,
  updateProperty,
  deleteProperty,
  slugify,
};
