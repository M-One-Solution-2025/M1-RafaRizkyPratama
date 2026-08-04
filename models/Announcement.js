module.exports = (sequelize, DataTypes) => sequelize.define('Announcement', {
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  file: { type: DataTypes.STRING }, // lampiran PDF
  publishedAt: { type: DataTypes.DATE },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'announcements' });
