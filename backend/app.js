const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

// Routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const branchRoutes = require('./routes/branches');
const eventRoutes = require('./routes/events');
const resourceRoutes = require('./routes/resources');
const sponsorRoutes = require('./routes/sponsors');
const newsRoutes = require('./routes/news');
const leadershipRoutes = require('./routes/leadership');
const analyticsRoutes = require('./routes/analytics');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/members', userRoutes);
app.use('/api/v1/branches', branchRoutes);
app.use('/api/v1/events', eventRoutes);
app.use('/api/v1/resources', resourceRoutes);
app.use('/api/v1/sponsors', sponsorRoutes);
app.use('/api/v1/news', newsRoutes);
app.use('/api/v1/leadership', leadershipRoutes);
app.use('/api/v1/analytics', analyticsRoutes);

// Health check
app.get('/api/v1/health', (req, res) => {
  res.json({ status: 'OK', message: 'Spirit Squad Backend is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

module.exports = app;