const express = require('express');
const reviewController = require('./review.controller');
const { propertyIdParamRule, idParamRule, addReviewRules } = require('./review.validation');
const protect = require('../../middlewares/protect');
const allowTo = require('../../middlewares/allowTo');
const validate = require('../../middlewares/validate');
const ROLES = require('../../constants/roles');

const router = express.Router();

router.get('/:propertyId', propertyIdParamRule, validate, reviewController.getReviews);
router.post('/:propertyId', protect, addReviewRules, validate, reviewController.addReview);
router.delete(
  '/:id',
  protect,
  allowTo(ROLES.ADMIN),
  idParamRule,
  validate,
  reviewController.deleteReview
);

module.exports = router;
