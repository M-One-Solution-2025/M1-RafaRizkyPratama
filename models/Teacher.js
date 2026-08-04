module.exports = (sequelize, DataTypes) => sequelize.define('Teacher', {
  userId: { type: DataTypes.INTEGER, allowNull: true },
  majorId: { type: DataTypes.INTEGER, allowNull: true },
  name: { type: DataTypes.STRING, allowNull: false },
  nip: { type: DataTypes.STRING },
  position: { type: DataTypes.STRING }, // jabatan
  subject: { type: DataTypes.STRING }, // mata pelajaran
  photo: { type: DataTypes.STRING },
  bio: { type: DataTypes.TEXT },
}, { tableName: 'teachers' });
