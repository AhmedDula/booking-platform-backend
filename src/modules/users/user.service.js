const User = require('./user.model');
const ApiError = require('../../utils/ApiError');
const { toPublic, toPublicList } = require('../../utils/mapper');

const findById = async (id) => {
  const user = await User.findById(id);
  if (!user) throw ApiError.notFound('User not found');
  return user;
};

const updateProfile = async (userId, updates) => {
  // Whitelist updatable fields — never let this touch role/email/password directly
  const allowed = (({ name, phone, avatar }) => ({ name, phone, avatar }))(updates);
  Object.keys(allowed).forEach((key) => allowed[key] === undefined && delete allowed[key]);

  const user = await User.findByIdAndUpdate(userId, allowed, {
    new: true,
    runValidators: true,
  });
  if (!user) throw ApiError.notFound('User not found');
  return toPublic(user);
};

const listUsers = async ({ page = 1, limit = 20 } = {}) => {
  const skip = (page - 1) * limit;
  const [users, total] = await Promise.all([
    User.find().skip(skip).limit(limit).sort('-createdAt'),
    User.countDocuments(),
  ]);
  return { users: toPublicList(users), total, page: Number(page), limit: Number(limit) };
};

const setActiveStatus = async (userId, isActive) => {
  const user = await User.findByIdAndUpdate(userId, { isActive }, { new: true });
  if (!user) throw ApiError.notFound('User not found');
  return toPublic(user);
};

module.exports = { findById, updateProfile, listUsers, setActiveStatus };
