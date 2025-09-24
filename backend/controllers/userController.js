const { User } = require('../models');

const getMembers = async (req, res) => {
  try {
    console.log('getMembers: Fetching all members');
    const members = await User.findAll({
      attributes: ['id', 'name', 'email', 'status', 'branch_id', 'becRole', 'isAlumni', 'graduationYear'],
      include: [{
        model: require('../models').Branch,
        as: 'branch',
        attributes: ['name', 'university']
      }]
    });
    console.log('getMembers: Found', members.length, 'members');
    members.forEach(m => console.log('getMembers: Member -', m.name, m.email, m.status));
    res.json(members);
  } catch (error) {
    console.error('Get members error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getMembersByBranch = async (req, res) => {
  try {
    const { branch } = req.params;
    const members = await User.findAll({
      where: { branch },
      attributes: ['id', 'name', 'email', 'status', 'branch', 'becRole', 'isAlumni', 'graduationYear']
    });
    res.json(members);
  } catch (error) {
    console.error('Get members by branch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getAlumni = async (req, res) => {
  try {
    const alumni = await User.findAll({
      where: { isAlumni: true },
      attributes: ['id', 'name', 'email', 'status', 'branch', 'becRole', 'isAlumni', 'graduationYear']
    });
    res.json(alumni);
  } catch (error) {
    console.error('Get alumni error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const [updatedRowsCount] = await User.update(updates, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    const updatedMember = await User.findByPk(id, {
      attributes: ['id', 'name', 'email', 'status', 'branch', 'becRole', 'isAlumni', 'graduationYear']
    });

    res.json(updatedMember);
  } catch (error) {
    console.error('Update member error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedRowsCount = await User.destroy({ where: { id } });

    if (deletedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Delete member error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const approveMember = async (req, res) => {
  try {
    const { id } = req.params;
    const [updatedRowsCount] = await User.update({ status: 'Approved' }, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Approve member error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const rejectMember = async (req, res) => {
  try {
    const { id } = req.params;
    await User.destroy({ where: { id } });
    res.json({ success: true });
  } catch (error) {
    console.error('Reject member error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const blockMember = async (req, res) => {
  try {
    const { id } = req.params;
    const [updatedRowsCount] = await User.update({ status: 'Blocked' }, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Block member error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const unblockMember = async (req, res) => {
  try {
    const { id } = req.params;
    const [updatedRowsCount] = await User.update({ status: 'Approved' }, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Unblock member error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const moveToAlumni = async (req, res) => {
  try {
    const { id } = req.params;
    const { graduationYear } = req.body;

    const [updatedRowsCount] = await User.update({
      isAlumni: true,
      status: 'Alumni',
      graduationYear
    }, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Move to alumni error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({ success: false, message: 'New password is required' });
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Hash new password
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await User.update({ password: hashedPassword }, { where: { id } });

    res.json({ success: true, message: 'Password reset successfully' });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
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
};