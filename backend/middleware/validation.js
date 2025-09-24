// Simple validation middleware
const validateRegister = (req, res, next) => {
  const { name, email, password, branch, becRole } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email format' });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  next();
};

const validateChangePassword = (req, res, next) => {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    return res.status(400).json({ success: false, message: 'Old password and new password are required' });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'New password must be at least 6 characters long' });
  }

  next();
};

const validateResetPassword = (req, res, next) => {
  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    return res.status(400).json({ success: false, message: 'Token and new password are required' });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'New password must be at least 6 characters long' });
  }

  next();
};

const validateEvent = (req, res, next) => {
  const { title, date } = req.body;

  if (!title || !date) {
    return res.status(400).json({ success: false, message: 'Title and date are required' });
  }

  next();
};

const validateNews = (req, res, next) => {
  const { title, content, date } = req.body;

  if (!title || !content || !date) {
    return res.status(400).json({ success: false, message: 'Title, content, and date are required' });
  }

  next();
};

const validateResource = (req, res, next) => {
  const { title, type } = req.body;

  if (!title || !type) {
    return res.status(400).json({ success: false, message: 'Title and type are required' });
  }

  const allowedTypes = ['PDF', 'Video', 'Document'];
  if (!allowedTypes.includes(type)) {
    return res.status(400).json({ success: false, message: 'Invalid resource type' });
  }

  next();
};

const validateSponsor = (req, res, next) => {
  const { company, contact, email } = req.body;

  if (!company || !contact || !email) {
    return res.status(400).json({ success: false, message: 'Company, contact, and email are required' });
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateChangePassword,
  validateResetPassword,
  validateEvent,
  validateNews,
  validateResource,
  validateSponsor
};