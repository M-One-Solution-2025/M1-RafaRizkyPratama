module.exports = (sequelize, DataTypes) => sequelize.define('Album', {
  name: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM('foto', 'video'), defaultValue: 'foto' },
}, { tableName: 'albums' });
