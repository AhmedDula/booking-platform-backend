const ApiError = require('../utils/ApiError');

// Usage: router.post('/', protect, allowTo(ROLES.ADMIN), createProperty)
const allowTo = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(ApiError.forbidden('You do not have permission to perform this action'));
  }
  next();
};

module.exports = allowTo;
