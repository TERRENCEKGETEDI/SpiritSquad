const express = require('express');
const router = express.Router();
const { register, login, logout, changePassword, requestPasswordReset, resetPassword } = require('../controllers/authController');
const { validateRegister, validateLogin, validateChangePassword, validateResetPassword } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');

// POST /api/v1/auth/register
router.post('/register', validateRegister, register);

// POST /api/v1/auth/login
router.post('/login', validateLogin, login);

// POST /api/v1/auth/logout
router.post('/logout', logout);

// POST /api/v1/auth/change-password
router.post('/change-password', authenticateToken, validateChangePassword, changePassword);

// POST /api/v1/auth/request-password-reset
router.post('/request-password-reset', requestPasswordReset);

// POST /api/v1/auth/reset-password
router.post('/reset-password', validateResetPassword, resetPassword);

module.exports = router;