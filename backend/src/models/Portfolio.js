const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Portfolio = sequelize.define('Portfolio', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    },
    unique: true
  },
  totalBalance: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0
  },
  cryptoBalance: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0
  },
  stockBalance: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0
  },
  bankBalance: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0
  },
  investmentBalance: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0
  },
  totalGain: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0
  },
  gainPercentage: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0
  },
  lastUpdated: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'portfolios',
  timestamps: true
});

User.hasOne(Portfolio, { foreignKey: 'userId', onDelete: 'CASCADE' });
Portfolio.belongsTo(User, { foreignKey: 'userId' });

module.exports = Portfolio;
