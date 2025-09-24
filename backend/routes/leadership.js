const express = require('express');
const router = express.Router();
const { getLeadership } = require('../controllers/leadershipController');

// GET /api/v1/leadership - Get all leadership
router.get('/', getLeadership);

module.exports = router;