module.exports = (sequelize, DataTypes) => sequelize.define('Achievement', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  year: { type: DataTypes.INTEGER, allowNull: false },
  level: { type: DataTypes.STRING }, // tingkat: sekolah/kota/provinsi/nasional
  image: { type: DataTypes.STRING },
}, { tableName: 'achievements' });
