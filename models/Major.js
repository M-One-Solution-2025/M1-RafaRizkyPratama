module.exports = (sequelize, DataTypes) => sequelize.define('Major', {
  name: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING, allowNull: false, unique: true },
  description: { type: DataTypes.TEXT },
  image: { type: DataTypes.STRING },
}, { tableName: 'majors' });
