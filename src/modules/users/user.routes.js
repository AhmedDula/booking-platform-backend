const express = require('express');
const userController = require('./user.controller');
const { updateProfileRules, setActiveStatusRules } = require('./user.validation');
const protect = require('../../middlewares/protect');
const allowTo = require('../../middlewares/allowTo');
const validate = require('../../middlewares/validate');
const ROLES = require('../../constants/roles');

const router = express.Router();

// All routes here require authentication
router.use(protect);

router.get('/me', userController.getMe);
router.put('/me', updateProfileRules, validate, userController.updateMe);

// Admin-only
router.get('/', allowTo(ROLES.ADMIN), userController.getUsers);
router.patch(
  '/:id/status',
  allowTo(ROLES.ADMIN),
  setActiveStatusRules,
  validate,
  userController.setActiveStatus
);

module.exports = router;
