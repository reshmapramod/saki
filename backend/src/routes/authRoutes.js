const express = require('express');
const { body } = require('express-validator');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');
const { authenticateCustomer, authenticateAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please wait 15 minutes and try again.',
  },
});

router.post(
  '/register',
  authLimiter,
  [
    body('fullName').trim().isLength({ min: 2, max: 120 }).withMessage('Full name must be 2–120 characters.'),
    body('email').trim().isEmail().withMessage('Please enter a valid email address.'),
    body('phone')
      .trim()
      .matches(/^[0-9+\-\s]{8,15}$/)
      .withMessage('Please enter a valid phone number.'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters.')
      .matches(/(?=.*[A-Za-z])(?=.*\d)/)
      .withMessage('Password must contain at least one letter and one number.'),
  ],
  handleValidation,
  authController.register
);

router.post(
  '/login',
  authLimiter,
  [
    body('email').trim().isEmail().withMessage('Please enter a valid email address.'),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  handleValidation,
  authController.login
);

router.get('/me', authenticateCustomer, authController.getMe);

router.post(
  '/admin/login',
  authLimiter,
  [
    body('email').trim().isEmail().withMessage('Please enter a valid admin email.'),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  handleValidation,
  authController.adminLogin
);

router.get('/admin/me', authenticateAdmin, authController.getAdminMe);

module.exports = router;
