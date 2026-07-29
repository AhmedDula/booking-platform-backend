const { body, param } = require('express-validator');
const PROPERTY_CATEGORIES = require('../../constants/propertyCategories');

const createPropertyRules = [
  body('title').trim().isLength({ min: 3, max: 150 }),
  body('description').trim().isLength({ min: 20 }),
  body('category').isIn(Object.values(PROPERTY_CATEGORIES)),
  body('location.city').trim().notEmpty(),
  body('location.country').trim().notEmpty(),
  body('pricePerNight').isFloat({ min: 0 }),
  body('maxGuests').isInt({ min: 1 }),
];

const updatePropertyRules = [
  param('id').isMongoId(),
  body('title').optional().trim().isLength({ min: 3, max: 150 }),
  body('category').optional().isIn(Object.values(PROPERTY_CATEGORIES)),
  body('pricePerNight').optional().isFloat({ min: 0 }),
  body('maxGuests').optional().isInt({ min: 1 }),
];

const idParamRule = [param('id').isMongoId().withMessage('Invalid property id')];

module.exports = { createPropertyRules, updatePropertyRules, idParamRule };
