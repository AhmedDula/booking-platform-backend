const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

// Place after an array of express-validator checks in a route:
//   router.post('/', [body('email').isEmail()], validate, controller)
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const message = errors
    .array()
    .map((e) => `${e.path}: ${e.msg}`)
    .join(', ');

  next(ApiError.badRequest(message));
};

module.exports = validate;
