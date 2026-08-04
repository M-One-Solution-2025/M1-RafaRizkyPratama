module.exports = (sequelize, DataTypes) => sequelize.define('Download', {
  title: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING }, // modul, formulir, panduan, kalender
  file: { type: DataTypes.STRING, allowNull: false },
}, { tableName: 'downloads' });
