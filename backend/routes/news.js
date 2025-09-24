const express = require('express');
const router = express.Router();
const { getNews, createNews, updateNews, deleteNews } = require('../controllers/newsController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { validateNews } = require('../middleware/validation');

// GET /api/v1/news - Get all news
router.get('/', getNews);

// POST /api/v1/news - Create news (admin only)
router.post('/', authenticateToken, requireAdmin, validateNews, createNews);

// PUT /api/v1/news/:id - Update news
router.put('/:id', authenticateToken, requireAdmin, updateNews);

// DELETE /api/v1/news/:id - Delete news
router.delete('/:id', authenticateToken, requireAdmin, deleteNews);

module.exports = router;