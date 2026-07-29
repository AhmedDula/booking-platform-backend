const express = require('express');
const disputeController = require('./dispute.controller');
const { idParamRule, raiseDisputeRules, resolveDisputeRules } = require('./dispute.validation');
const protect = require('../../middlewares/protect');
const allowTo = require('../../middlewares/allowTo');
const validate = require('../../middlewares/validate');
const ROLES = require('../../constants/roles');

const router = express.Router();

router.use(protect);

router.post('/', raiseDisputeRules, validate, disputeController.raiseDispute);
router.get('/my', disputeController.getMyDisputes);
router.get('/', allowTo(ROLES.ADMIN), disputeController.getAllDisputes);
router.put(
  '/:id/review',
  allowTo(ROLES.ADMIN),
  idParamRule,
  validate,
  disputeController.setUnderReview
);
router.put(
  '/:id/resolve',
  allowTo(ROLES.ADMIN),
  resolveDisputeRules,
  validate,
  disputeController.resolveDispute
);

module.exports = router;
