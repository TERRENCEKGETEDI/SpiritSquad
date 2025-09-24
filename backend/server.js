require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./config/database');
// Load models to ensure they are registered
require('./models');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Sync database
    await sequelize.sync({ force: false }); // Set to true for development to reset DB
    console.log('Database connected and synced.');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error);
  }
}

startServer();