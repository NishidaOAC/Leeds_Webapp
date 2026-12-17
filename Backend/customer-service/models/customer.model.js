const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Customer = sequelize.define('Customer', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  customerType: {
    type: DataTypes.ENUM('AIRLINE', 'MRO', 'OTHER'),
    allowNull: false,
    defaultValue: 'OTHER' // Prevents crash if existing rows are empty
  },
  customerCode: { type: DataTypes.STRING, allowNull: true },
  contactPerson: { type: DataTypes.STRING, allowNull: true },
  email: { type: DataTypes.STRING, allowNull: true },
  phone: { type: DataTypes.STRING, allowNull: true },
  website: { type: DataTypes.STRING, allowNull: true },
  addressLine1: { type: DataTypes.STRING, allowNull: true },
  addressLine2: { type: DataTypes.STRING, allowNull: true },
  city: { type: DataTypes.STRING, allowNull: true },
  state: { type: DataTypes.STRING, allowNull: true },
  country: { type: DataTypes.STRING, allowNull: true },
  postalCode: { type: DataTypes.STRING, allowNull: true },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'customers',
  timestamps: true,
  underscored: true, // Maps camelCase (createdAt) to snake_case (created_at)
});

module.exports = Customer;
