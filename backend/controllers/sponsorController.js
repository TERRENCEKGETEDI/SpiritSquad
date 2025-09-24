const { Sponsor } = require('../models');

const submitSponsorForm = async (req, res) => {
  try {
    const { company, contact, email, level } = req.body;

    const sponsor = await Sponsor.create({
      company,
      contact,
      email,
      level: level || 'Bronze',
      status: 'Pending'
    });

    res.status(201).json({
      success: true,
      sponsor: {
        id: sponsor.id,
        company: sponsor.company,
        contact: sponsor.contact,
        email: sponsor.email,
        level: sponsor.level,
        status: sponsor.status
      }
    });
  } catch (error) {
    console.error('Submit sponsor form error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getPendingSponsors = async (req, res) => {
  try {
    const sponsors = await Sponsor.findAll({
      where: { status: 'Pending' },
      order: [['created_at', 'DESC']]
    });
    res.json(sponsors);
  } catch (error) {
    console.error('Get pending sponsors error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getApprovedSponsors = async (req, res) => {
  try {
    const sponsors = await Sponsor.findAll({
      where: { status: 'Approved' },
      order: [['created_at', 'DESC']]
    });
    res.json(sponsors);
  } catch (error) {
    console.error('Get approved sponsors error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const approveSponsor = async (req, res) => {
  try {
    const { id } = req.params;
    const [updatedRowsCount] = await Sponsor.update({ status: 'Approved' }, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Sponsor not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Approve sponsor error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const rejectSponsor = async (req, res) => {
  try {
    const { id } = req.params;
    const [updatedRowsCount] = await Sponsor.update({ status: 'Rejected' }, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Sponsor not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Reject sponsor error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getSponsorDashboard = async (req, res) => {
  try {
    const { id } = req.params;

    const sponsor = await Sponsor.findByPk(id);
    if (!sponsor) {
      return res.status(404).json({ success: false, message: 'Sponsor not found' });
    }

    // Mock data for dashboard - in real app, this would be calculated
    const dashboard = {
      level: sponsor.level,
      eventsSponsored: sponsor.level === 'Gold' ? 3 : sponsor.level === 'Silver' ? 2 : 1,
      benefits: getBenefitsByLevel(sponsor.level)
    };

    res.json(dashboard);
  } catch (error) {
    console.error('Get sponsor dashboard error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getBenefitsByLevel = (level) => {
  const benefits = {
    Bronze: ['Logo on website'],
    Silver: ['Logo on website', 'Mention in newsletters'],
    Gold: ['Logo on website', 'Mention in newsletters', 'Booth at events']
  };
  return benefits[level] || benefits.Bronze;
};

module.exports = {
  submitSponsorForm,
  getPendingSponsors,
  getApprovedSponsors,
  approveSponsor,
  rejectSponsor,
  getSponsorDashboard
};