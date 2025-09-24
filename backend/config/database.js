const { Sequelize } = require('sequelize');
const path = require('path');

// Use SQLite for development
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: console.log, // Set to false to disable logging
});

module.exports = { sequelize };