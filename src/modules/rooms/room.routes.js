const express = require('express');
const roomController = require('./room.controller');
const {
  propertyIdParamRule,
  idParamRule,
  createRoomRules,
  updateRoomRules,
} = require('./room.validation');
const protect = require('../../middlewares/protect');
const allowTo = require('../../middlewares/allowTo');
const validate = require('../../middlewares/validate');
const ROLES = require('../../constants/roles');

const router = express.Router();

// Public
router.get('/property/:propertyId', propertyIdParamRule, validate, roomController.getRoomsForProperty);
router.get('/:id', idParamRule, validate, roomController.getRoom);

// Admin / concierge only
router.post(
  '/property/:propertyId',
  protect,
  allowTo(ROLES.ADMIN, ROLES.CONCIERGE),
  createRoomRules,
  validate,
  roomController.createRoom
);

router.put(
  '/:id',
  protect,
  allowTo(ROLES.ADMIN, ROLES.CONCIERGE),
  updateRoomRules,
  validate,
  roomController.updateRoom
);

router.delete('/:id', protect, allowTo(ROLES.ADMIN), idParamRule, validate, roomController.deleteRoom);

module.exports = router;
