const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../controllers/analyticsController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// GET /api/v1/analytics - Get analytics data (admin only)
router.get('/', authenticateToken, requireAdmin, getAnalytics);

module.exports = router;