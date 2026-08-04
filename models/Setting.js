module.exports = (sequelize, DataTypes) => sequelize.define('Setting', {
  key: { type: DataTypes.STRING, allowNull: false, unique: true },
  value: { type: DataTypes.TEXT },
}, { tableName: 'settings' });
