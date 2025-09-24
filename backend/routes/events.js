const express = require('express');
const router = express.Router();
const { getEvents, createEvent, updateEvent, deleteEvent, rsvpEvent, getEventRSVPs } = require('../controllers/eventController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { validateEvent } = require('../middleware/validation');

// GET /api/v1/events - Get all events
router.get('/', getEvents);

// POST /api/v1/events - Create event (admin only)
router.post('/', authenticateToken, requireAdmin, validateEvent, createEvent);

// PUT /api/v1/events/:id - Update event (admin only)
router.put('/:id', authenticateToken, requireAdmin, updateEvent);

// DELETE /api/v1/events/:id - Delete event (admin only)
router.delete('/:id', authenticateToken, requireAdmin, deleteEvent);

// POST /api/v1/events/:id/rsvp - RSVP to event (authenticated users)
router.post('/:id/rsvp', authenticateToken, rsvpEvent);

// GET /api/v1/events/:id/rsvps - Get RSVPed users for event (admin only)
router.get('/:id/rsvps', authenticateToken, requireAdmin, getEventRSVPs);

module.exports = router;