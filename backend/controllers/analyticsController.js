const { User, Event, Resource, Sponsor, News } = require('../models');

const getAnalytics = async (req, res) => {
  try {
    const [membersCount, eventsCount, resourcesCount, sponsorsCount] = await Promise.all([
      User.count(),
      Event.count(),
      Resource.count(),
      Sponsor.count()
    ]);

    const analytics = [
      { label: 'Members', value: membersCount },
      { label: 'Events', value: eventsCount },
      { label: 'Resources', value: resourcesCount },
      { label: 'Sponsors', value: sponsorsCount }
    ];

    res.json(analytics);
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getAnalytics };