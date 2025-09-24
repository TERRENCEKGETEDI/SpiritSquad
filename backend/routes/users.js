const express = require('express');
const router = express.Router();
const {
  getMembers,
  getMembersByBranch,
  getAlumni,
  updateMember,
  deleteMember,
  approveMember,
  rejectMember,
  blockMember,
  unblockMember,
  moveToAlumni,
  resetPassword
} = require('../controllers/userController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// GET /api/v1/members - Get all members (admin only)
router.get('/', authenticateToken, requireAdmin, getMembers);

// GET /api/v1/members/alumni - Get alumni members
router.get('/alumni', getAlumni);

// GET /api/v1/members/branch/:branch - Get members by branch
router.get('/branch/:branch', getMembersByBranch);

// PUT /api/v1/members/:id - Update member (admin only)
router.put('/:id', authenticateToken, requireAdmin, updateMember);

// DELETE /api/v1/members/:id - Delete member (admin only)
router.delete('/:id', authenticateToken, requireAdmin, deleteMember);

// POST /api/v1/members/:id/approve - Approve member
router.post('/:id/approve', authenticateToken, requireAdmin, approveMember);

// POST /api/v1/members/:id/reject - Reject member
router.post('/:id/reject', authenticateToken, requireAdmin, rejectMember);

// POST /api/v1/members/:id/block - Block member
router.post('/:id/block', authenticateToken, requireAdmin, blockMember);

// POST /api/v1/members/:id/unblock - Unblock member
router.post('/:id/unblock', authenticateToken, requireAdmin, unblockMember);

// POST /api/v1/members/:id/move-to-alumni - Move to alumni
router.post('/:id/move-to-alumni', authenticateToken, requireAdmin, moveToAlumni);

// POST /api/v1/members/:id/reset-password - Reset password (admin only)
router.post('/:id/reset-password', authenticateToken, requireAdmin, resetPassword);

module.exports = router;