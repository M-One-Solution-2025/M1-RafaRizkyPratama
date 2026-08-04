module.exports = (sequelize, DataTypes) => sequelize.define('ActivityLog', {
  userId: { type: DataTypes.INTEGER },
  action: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  ipAddress: { type: DataTypes.STRING },
}, { tableName: 'activity_logs' });
