const { body, param } = require('express-validator');

const propertyIdParamRule = [param('propertyId').isMongoId().withMessage('Invalid property id')];
const idParamRule = [param('id').isMongoId().withMessage('Invalid review id')];

const addReviewRules = [
  ...propertyIdParamRule,
  body('rating').isInt({ min: 1, max: 5 }).withMessage('rating must be 1-5'),
  body('comment').trim().isLength({ min: 5, max: 1000 }),
];

module.exports = { propertyIdParamRule, idParamRule, addReviewRules };
