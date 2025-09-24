const { Event, EventRSVP, User } = require('../models');

const getEvents = async (req, res) => {
  try {
    const events = await Event.findAll({
      include: [{
        model: User,
        as: 'creator',
        attributes: ['name']
      }],
      order: [['date', 'ASC']]
    });

    const userId = req.user ? req.user.id : null;

    const eventsWithRSVP = await Promise.all(events.map(async (event) => {
      const rsvpCount = await EventRSVP.count({ where: { event_id: event.id } });
      let userRsvped = false;
      if (userId) {
        const existingRSVP = await EventRSVP.findOne({
          where: { user_id: userId, event_id: event.id }
        });
        userRsvped = !!existingRSVP;
      }
      return {
        id: event.id,
        title: event.title,
        date: event.date,
        description: event.description,
        location: event.location,
        time: event.time,
        rsvpCount,
        userRsvped
      };
    }));

    res.json(eventsWithRSVP);
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const createEvent = async (req, res) => {
  try {
    const { title, date, description, location, time } = req.body;
    const created_by = req.user.id;

    const event = await Event.create({
      title,
      date,
      description,
      location,
      time,
      created_by
    });

    res.status(201).json({
      success: true,
      event: {
        id: event.id,
        title: event.title,
        date: event.date,
        description: event.description,
        location: event.location,
        time: event.time
      }
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const [updatedRowsCount] = await Event.update(updates, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const updatedEvent = await Event.findByPk(id);
    res.json({ success: true, event: updatedEvent });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedRowsCount = await Event.destroy({ where: { id } });

    if (deletedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const rsvpEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    // Check if event exists
    const event = await Event.findByPk(id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Check if already RSVPed
    const existingRSVP = await EventRSVP.findOne({
      where: { user_id, event_id: id }
    });

    if (existingRSVP) {
      // Remove RSVP
      await existingRSVP.destroy();
      res.json({ success: true, rsvped: false });
    } else {
      // Add RSVP
      await EventRSVP.create({ user_id, event_id: id });
      res.json({ success: true, rsvped: true });
    }
  } catch (error) {
    console.error('RSVP event error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getEventRSVPs = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if event exists
    const event = await Event.findByPk(id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const rsvps = await EventRSVP.findAll({
      where: { event_id: id },
      include: [{
        model: User,
        attributes: ['id', 'name', 'email']
      }]
    });

    const rsvpUsers = rsvps.map(rsvp => ({
      id: rsvp.User.id,
      name: rsvp.User.name,
      email: rsvp.User.email
    }));

    res.json({ success: true, rsvps: rsvpUsers });
  } catch (error) {
    console.error('Get event RSVPs error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  rsvpEvent,
  getEventRSVPs
};