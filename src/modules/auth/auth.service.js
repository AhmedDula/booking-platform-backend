const User = require('../users/user.model');
const ApiError = require('../../utils/ApiError');
const { comparePassword } = require('../../utils/hash');
const { signToken } = require('../../utils/token');
const { toPublic } = require('../../utils/mapper');

const register = async ({ name, email, password, phone }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw ApiError.conflict('An account with this email already exists');
  }

  const user = await User.create({ name, email, password, phone });
  const token = signToken({ id: user._id, role: user.role });

  return { user: toPublic(user), token };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await comparePassword(password, user.password))) {
    throw ApiError.unauthorized('Invalid email or password');
  }
  if (!user.isActive) {
    throw ApiError.forbidden('This account has been deactivated');
  }

  const token = signToken({ id: user._id, role: user.role });
  return { user: toPublic(user), token };
};

module.exports = { register, login };
