const { body, param } = require('express-validator');
const BOOKING_STATUS = require('../../constants/bookingStatus');

const idParamRule = [param('id').isMongoId().withMessage('Invalid booking id')];

const createBookingRules = [
  body('property').isMongoId().withMessage('Valid property id required'),
  body('room').optional().isMongoId(),
  body('checkIn').isISO8601().toDate().withMessage('checkIn must be a valid date'),
  body('checkOut').isISO8601().toDate().withMessage('checkOut must be a valid date'),
  body('guests').isInt({ min: 1 }).withMessage('guests must be at least 1'),
  body('specialRequests').optional().isString().isLength({ max: 500 }),
];

const updateStatusRules = [
  ...idParamRule,
  body('status').isIn(Object.values(BOOKING_STATUS)).withMessage('Invalid status value'),
];

module.exports = { idParamRule, createBookingRules, updateStatusRules };
