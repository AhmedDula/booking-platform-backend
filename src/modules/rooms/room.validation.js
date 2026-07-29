const { body, param } = require('express-validator');

const propertyIdParamRule = [param('propertyId').isMongoId().withMessage('Invalid property id')];
const idParamRule = [param('id').isMongoId().withMessage('Invalid room id')];

const createRoomRules = [
  ...propertyIdParamRule,
  body('name').trim().notEmpty(),
  body('pricePerNight').isFloat({ min: 0 }),
  body('capacity').isInt({ min: 1 }),
  body('type').optional().isIn(['standard', 'deluxe', 'suite', 'presidential']),
];

const updateRoomRules = [
  ...idParamRule,
  body('pricePerNight').optional().isFloat({ min: 0 }),
  body('capacity').optional().isInt({ min: 1 }),
];

module.exports = { propertyIdParamRule, idParamRule, createRoomRules, updateRoomRules };
