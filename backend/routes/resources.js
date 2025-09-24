const express = require('express');
const router = express.Router();
const { getResources, uploadResource, updateResource, deleteResource, downloadResource } = require('../controllers/resourceController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { validateResource } = require('../middleware/validation');
const upload = require('../middleware/upload');

// GET /api/v1/resources - Get all resources
router.get('/', getResources);

// POST /api/v1/resources - Upload resource (admin only)
router.post('/', authenticateToken, requireAdmin, upload.single('file'), validateResource, uploadResource);

// PUT /api/v1/resources/:id - Update resource
router.put('/:id', authenticateToken, requireAdmin, updateResource);

// DELETE /api/v1/resources/:id - Delete resource
router.delete('/:id', authenticateToken, requireAdmin, deleteResource);

// GET /api/v1/resources/:id/download - Download resource
router.get('/:id/download', downloadResource);

module.exports = router;