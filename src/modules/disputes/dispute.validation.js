const { body, param } = require('express-validator');
const DISPUTE_STATUS = require('../../constants/disputeStatus');

const idParamRule = [param('id').isMongoId().withMessage('Invalid dispute id')];

const raiseDisputeRules = [
  body('booking').isMongoId().withMessage('Valid booking id required'),
  body('reason').isIn(['no-show', 'property-condition', 'policy-violation', 'other']),
  body('description').trim().isLength({ min: 10, max: 2000 }),
];

const resolveDisputeRules = [
  ...idParamRule,
  body('status').isIn([DISPUTE_STATUS.RESOLVED, DISPUTE_STATUS.REJECTED]),
  body('resolutionNote').trim().isLength({ min: 5, max: 2000 }),
];

module.exports = { idParamRule, raiseDisputeRules, resolveDisputeRules };
