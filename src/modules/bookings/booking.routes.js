const express = require('express');
const bookingController = require('./booking.controller');
const {
  idParamRule,
  createBookingRules,
  updateStatusRules,
} = require('./booking.validation');
const protect = require('../../middlewares/protect');
const allowTo = require('../../middlewares/allowTo');
const validate = require('../../middlewares/validate');
const ROLES = require('../../constants/roles');

const router = express.Router();

router.use(protect);

router.post('/', createBookingRules, validate, bookingController.createBooking);
router.get('/my', bookingController.getMyBookings);
router.get('/', allowTo(ROLES.ADMIN, ROLES.CONCIERGE), bookingController.getAllBookings);
router.get('/:id', idParamRule, validate, bookingController.getBooking);
router.put(
  '/:id/status',
  allowTo(ROLES.ADMIN, ROLES.CONCIERGE),
  updateStatusRules,
  validate,
  bookingController.updateStatus
);
router.put('/:id/cancel', idParamRule, validate, bookingController.cancelBooking);

module.exports = router;
