const { Branch, User, Event, News, Resource } = require('../models');

const getBranches = async (req, res) => {
  try {
    const branches = await Branch.findAll();
    res.json(branches);
  } catch (error) {
    console.error('Get branches error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getBranchById = async (req, res) => {
  try {
    const { id } = req.params;
    const branch = await Branch.findByPk(id, {
      include: [
        {
          model: User,
          as: 'userBranch',
          attributes: ['id', 'name', 'status', 'isAlumni', 'becRole']
        }
      ]
    });

    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }

    res.json(branch);
  } catch (error) {
    console.error('Get branch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const createBranch = async (req, res) => {
  try {
    const { name, university, province } = req.body;

    const branch = await Branch.create({
      name,
      university,
      province
    });

    res.status(201).json(branch);
  } catch (error) {
    console.error('Create branch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, university, province } = req.body;

    const branch = await Branch.findByPk(id);
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }

    await branch.update({ name, university, province });
    res.json(branch);
  } catch (error) {
    console.error('Update branch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteBranch = async (req, res) => {
  try {
    const { id } = req.params;

    const branch = await Branch.findByPk(id);
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }

    await branch.destroy();
    res.json({ success: true, message: 'Branch deleted successfully' });
  } catch (error) {
    console.error('Delete branch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getBranchStats = async (req, res) => {
  try {
    const { id } = req.params;

    const branch = await Branch.findByPk(id);
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }

    // Get member and alumni counts
    const members = await User.findAll({
      where: { branch_id: id }
    });

    const memberCount = members.filter(m => m.status === 'Approved' && !m.isAlumni).length;
    const alumniCount = members.filter(m => m.isAlumni).length;
    const pendingCount = members.filter(m => m.status === 'Pending').length;

    // Update branch counts
    await branch.update({ member_count: memberCount, alumni_count: alumniCount });

    // Get branch events, news, resources counts
    const [eventsCount, newsCount, resourcesCount] = await Promise.all([
      Event.count({ where: { branch_id: id } }),
      News.count({ where: { branch_id: id } }),
      Resource.count({ where: { branch_id: id } })
    ]);

    res.json({
      branch: branch.name,
      university: branch.university,
      province: branch.province,
      memberCount,
      alumniCount,
      pendingCount,
      eventsCount,
      newsCount,
      resourcesCount
    });
  } catch (error) {
    console.error('Get branch stats error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getBranches,
  getBranchById,
  createBranch,
  updateBranch,
  deleteBranch,
  getBranchStats
};