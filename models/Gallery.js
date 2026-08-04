module.exports = (sequelize, DataTypes) => sequelize.define('Gallery', {
  albumId: { type: DataTypes.INTEGER },
  caption: { type: DataTypes.STRING },
  file: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM('foto', 'video'), defaultValue: 'foto' },
}, { tableName: 'gallery' });
