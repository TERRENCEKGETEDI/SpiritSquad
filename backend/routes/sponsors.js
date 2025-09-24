const express = require('express');
const router = express.Router();
const { submitSponsorForm, getPendingSponsors, getApprovedSponsors, approveSponsor, rejectSponsor, getSponsorDashboard } = require('../controllers/sponsorController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { validateSponsor } = require('../middleware/validation');

// POST /api/v1/sponsors - Submit sponsor form
router.post('/', validateSponsor, submitSponsorForm);

// GET /api/v1/sponsors/pending - Get pending sponsors (admin only)
// GET /api/v1/sponsors - Get approved sponsors
router.get('/', getApprovedSponsors);
router.get('/pending', authenticateToken, requireAdmin, getPendingSponsors);

// PUT /api/v1/sponsors/:id/approve - Approve sponsor (admin only)
// PUT /api/v1/sponsors/:id/reject - Reject sponsor (admin only)
router.put('/:id/approve', authenticateToken, requireAdmin, approveSponsor);
router.put('/:id/reject', authenticateToken, requireAdmin, rejectSponsor);

// GET /api/v1/sponsors/:id/dashboard - Get sponsor dashboard
router.get('/:id/dashboard', getSponsorDashboard);

module.exports = router;