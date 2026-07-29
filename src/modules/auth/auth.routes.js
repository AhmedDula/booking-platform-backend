const express = require('express');
const authController = require('./auth.controller');
const { registerRules, loginRules } = require('./auth.validation');
const validate = require('../../middlewares/validate');
const protect = require('../../middlewares/protect');
const { authLimiter } = require('../../middlewares/rateLimiter');

const router = express.Router();

router.post('/register', authLimiter, registerRules, validate, authController.register);
router.post('/login', authLimiter, loginRules, validate, authController.login);
router.post('/logout', authController.logout);
router.get('/me', protect, authController.getMe);

module.exports = router;
