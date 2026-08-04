module.exports = (sequelize, DataTypes) => sequelize.define('News', {
  categoryId: { type: DataTypes.INTEGER },
  authorId: { type: DataTypes.INTEGER },
  title: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING, allowNull: false, unique: true },
  excerpt: { type: DataTypes.STRING },
  content: { type: DataTypes.TEXT, allowNull: false },
  thumbnail: { type: DataTypes.STRING },
  status: { type: DataTypes.ENUM('draft', 'published'), defaultValue: 'draft' },
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
  publishedAt: { type: DataTypes.DATE },
}, { tableName: 'news' });
