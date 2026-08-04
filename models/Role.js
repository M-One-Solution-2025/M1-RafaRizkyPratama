module.exports = (sequelize, DataTypes) => sequelize.define('Role', {
  name: { type: DataTypes.STRING, allowNull: false, unique: true }, // admin, operator, guru, kepala_sekolah
  label: { type: DataTypes.STRING },
}, { tableName: 'roles' });
