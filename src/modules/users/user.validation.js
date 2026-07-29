const { body, param } = require('express-validator');

const updateProfileRules = [
  body('name').optional().isString().trim().isLength({ min: 2, max: 80 }),
  body('phone').optional().isString().trim(),
  body('avatar').optional().isURL().withMessage('Avatar must be a valid URL'),
];

const setActiveStatusRules = [
  param('id').isMongoId().withMessage('Invalid user id'),
  body('isActive').isBoolean().withMessage('isActive must be a boolean'),
];

module.exports = { updateProfileRules, setActiveStatusRules };
