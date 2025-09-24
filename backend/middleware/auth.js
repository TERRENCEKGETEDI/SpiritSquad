const jwt = require('jsonwebtoken');
const { User } = require('../models');

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ success: false, message: 'Invalid token' });
  }
};

const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Authentication required' });
  }

  // Allow NEC, BEC, MASTER roles and committee members
  const adminRoles = ['NEC', 'BEC', 'MASTER', 'Master Admin', 'NEC Member', 'BEC Committee', 'nec_member', 'bec_member'];
  if (!adminRoles.includes(req.user.becRole)) {
    return res.status(403).json({ success: false, message: 'Admin access required' });
  }

  next();
};

module.exports = { authenticateToken, requireAdmin };