const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const register = async (req, res) => {
  try {
    const { name, email, password, branch, becRole } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      branch,
      becRole,
      status: 'Pending'
    });

    res.status(201).json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        status: user.status
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const login = async (req, res) => {
  try {
    console.log('login: Start login attempt');
    console.log('login: req.body:', JSON.stringify(req.body, null, 2));
    const { email, password } = req.body;
    console.log('login: email type:', typeof email, 'value:', email);
    console.log('login: password type:', typeof password, 'length:', password ? password.length : 'undefined');

    if (!email || !password) {
      console.log('login: Missing email or password');
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    // Find user
    console.log('login: Finding user with email:', email);
    const user = await User.findOne({ where: { email } });
    console.log('login: User found:', !!user);
    if (user) {
      console.log('login: User details:', { id: user.id, name: user.name, email: user.email, status: user.status, passwordHashLength: user.password.length });
    } else {
      console.log('login: No user found with email:', email);
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check password
    console.log('login: Checking password');
    const isValidPassword = await bcrypt.compare(password, user.password);
    console.log('login: Password valid:', isValidPassword);
    if (!isValidPassword) {
      console.log('login: Password mismatch');
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check user status
    console.log('login: Checking status:', user.status);
    if (user.status !== 'Approved' && user.status !== 'Alumni') {
      console.log('login: User status not approved:', user.status);
      return res.status(401).json({ success: false, message: 'Account not approved' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        becRole: user.becRole,
        status: user.status
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const logout = async (req, res) => {
  // For JWT, logout is handled client-side by removing the token
  res.json({ success: true, message: 'Logged out successfully' });
};

const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const userId = req.user.id;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ success: false, message: 'Old password and new password are required' });
    }

    // Find user
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Verify old password
    const isValidPassword = await bcrypt.compare(oldPassword, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await User.update({ password: hashedPassword }, { where: { id: userId } });

    res.json({ success: true, message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const requestPasswordReset = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required' });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      // Don't reveal if email exists or not for security
      return res.json({ success: true, message: 'If the email exists, a reset token has been sent' });
    }

    // Generate reset token
    const resetToken = require('crypto').randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

    // Save token to user
    await User.update({
      resetPasswordToken: resetToken,
      resetPasswordExpires: resetTokenExpiry
    }, { where: { id: user.id } });

    // For now, just return the token (in production, send via email)
    res.json({
      success: true,
      message: 'Password reset token generated',
      resetToken: resetToken // Remove this in production
    });
  } catch (error) {
    console.error('Request password reset error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ success: false, message: 'Token and new password are required' });
    }

    const user = await User.findOne({
      where: {
        resetPasswordToken: token,
        resetPasswordExpires: { [require('sequelize').Op.gt]: new Date() }
      }
    });

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid or expired token' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password and clear reset token
    await User.update({
      password: hashedPassword,
      resetPasswordToken: null,
      resetPasswordExpires: null
    }, { where: { id: user.id } });

    res.json({ success: true, message: 'Password reset successfully' });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { register, login, logout, changePassword, requestPasswordReset, resetPassword };