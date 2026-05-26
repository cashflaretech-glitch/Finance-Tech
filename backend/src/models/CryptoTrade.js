const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const CryptoTrade = sequelize.define('CryptoTrade', {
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
    }
  },
  cryptoSymbol: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tradeType: {
    type: DataTypes.ENUM('buy', 'sell'),
    allowNull: false
  },
  quantity: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false
  },
  pricePerUnit: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false
  },
  totalAmount: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false
  },
  fee: {
    type: DataTypes.DECIMAL(18, 8),
    defaultValue: 0
  },
  status: {
    type: DataTypes.ENUM('pending', 'completed', 'failed', 'cancelled'),
    defaultValue: 'pending'
  },
  transactionHash: {
    type: DataTypes.STRING,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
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
  tableName: 'crypto_trades',
  timestamps: true
});

User.hasMany(CryptoTrade, { foreignKey: 'userId', onDelete: 'CASCADE' });
CryptoTrade.belongsTo(User, { foreignKey: 'userId' });

module.exports = CryptoTrade;
