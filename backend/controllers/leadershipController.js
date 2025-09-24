const { Leadership } = require('../models');

const getLeadership = async (req, res) => {
  try {
    const leadership = await Leadership.findAll({
      order: [['created_at', 'ASC']]
    });
    res.json(leadership);
  } catch (error) {
    console.error('Get leadership error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getLeadership
};