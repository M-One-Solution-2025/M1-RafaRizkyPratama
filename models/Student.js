module.exports = (sequelize, DataTypes) => sequelize.define('Student', {
  majorId: { type: DataTypes.INTEGER },
  name: { type: DataTypes.STRING, allowNull: false },
  nisn: { type: DataTypes.STRING },
  grade: { type: DataTypes.STRING }, // kelas
  photo: { type: DataTypes.STRING },
}, { tableName: 'students' });
