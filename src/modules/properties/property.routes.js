const express = require('express');
const propertyController = require('./property.controller');
const {
  createPropertyRules,
  updatePropertyRules,
  idParamRule,
} = require('./property.validation');
const protect = require('../../middlewares/protect');
const allowTo = require('../../middlewares/allowTo');
const validate = require('../../middlewares/validate');
const upload = require('../../middlewares/upload.middleware');
const ROLES = require('../../constants/roles');

const router = express.Router();

// Public
router.get('/', propertyController.getProperties);
router.get('/:slug', propertyController.getPropertyBySlug);

// Admin / concierge only
router.post(
  '/',
  protect,
  allowTo(ROLES.ADMIN, ROLES.CONCIERGE),
  createPropertyRules,
  validate,
  propertyController.createProperty
);

router.put(
  '/:id',
  protect,
  allowTo(ROLES.ADMIN, ROLES.CONCIERGE),
  updatePropertyRules,
  validate,
  propertyController.updateProperty
);

router.delete(
  '/:id',
  protect,
  allowTo(ROLES.ADMIN),
  idParamRule,
  validate,
  propertyController.deleteProperty
);

router.post(
  '/:id/images',
  protect,
  allowTo(ROLES.ADMIN, ROLES.CONCIERGE),
  idParamRule,
  validate,
  upload.array('images', 10),
  propertyController.uploadImages
);

module.exports = router;
