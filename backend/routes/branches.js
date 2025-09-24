const express = require('express');
const router = express.Router();
const {
  getBranches,
  getBranchById,
  createBranch,
  updateBranch,
  deleteBranch,
  getBranchStats
} = require('../controllers/branchController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// GET /api/v1/branches - Get all branches
router.get('/', authenticateToken, getBranches);

// GET /api/v1/branches/:id - Get branch by ID
router.get('/:id', authenticateToken, getBranchById);

// GET /api/v1/branches/:id/stats - Get branch statistics
router.get('/:id/stats', authenticateToken, getBranchStats);

// POST /api/v1/branches - Create new branch (NEC/Master Admin only)
router.post('/', authenticateToken, requireAdmin, createBranch);

// PUT /api/v1/branches/:id - Update branch (NEC/Master Admin only)
router.put('/:id', authenticateToken, requireAdmin, updateBranch);

// DELETE /api/v1/branches/:id - Delete branch (Master Admin only)
router.delete('/:id', authenticateToken, requireAdmin, deleteBranch);

module.exports = router;