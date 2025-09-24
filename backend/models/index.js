const { sequelize } = require('../config/database');

// Import models
const User = require('./User');
const Branch = require('./Branch');
const Event = require('./Event');
const EventRSVP = require('./EventRSVP');
const Resource = require('./Resource');
const Sponsor = require('./Sponsor');
const News = require('./News');
const Leadership = require('./Leadership');

// Set up associations
Branch.hasMany(User, { foreignKey: 'branch_id' });
User.belongsTo(Branch, { foreignKey: 'branch_id', as: 'branch' });

User.hasMany(Event, { foreignKey: 'created_by' });
Event.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

Branch.hasMany(Event, { foreignKey: 'branch_id' });
Event.belongsTo(Branch, { foreignKey: 'branch_id', as: 'eventBranch' });

User.hasMany(EventRSVP, { foreignKey: 'user_id' });
Event.hasMany(EventRSVP, { foreignKey: 'event_id' });
EventRSVP.belongsTo(User, { foreignKey: 'user_id' });
EventRSVP.belongsTo(Event, { foreignKey: 'event_id' });

User.hasMany(Resource, { foreignKey: 'uploaded_by' });
Resource.belongsTo(User, { foreignKey: 'uploaded_by', as: 'uploader' });

Branch.hasMany(Resource, { foreignKey: 'branch_id' });
Resource.belongsTo(Branch, { foreignKey: 'branch_id', as: 'resourceBranch' });

User.hasMany(News, { foreignKey: 'author_id' });
News.belongsTo(User, { foreignKey: 'author_id', as: 'author' });

Branch.hasMany(News, { foreignKey: 'branch_id' });
News.belongsTo(Branch, { foreignKey: 'branch_id', as: 'newsBranch' });

module.exports = { sequelize, User, Branch, Event, EventRSVP, Resource, Sponsor, News, Leadership };