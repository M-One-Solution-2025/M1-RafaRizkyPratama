module.exports = (sequelize, DataTypes) => sequelize.define('Ppdb', {
  registrationNumber: { type: DataTypes.STRING, allowNull: false, unique: true },
  majorId: { type: DataTypes.INTEGER },
  fullName: { type: DataTypes.STRING, allowNull: false },
  nisn: { type: DataTypes.STRING },
  birthPlace: { type: DataTypes.STRING },
  birthDate: { type: DataTypes.DATEONLY },
  gender: { type: DataTypes.ENUM('L', 'P') },
  address: { type: DataTypes.TEXT },
  phone: { type: DataTypes.STRING },
  parentName: { type: DataTypes.STRING },
  previousSchool: { type: DataTypes.STRING },
  documentFile: { type: DataTypes.STRING }, // KK/Ijazah/dll (di-zip atau satu file)
  photoFile: { type: DataTypes.STRING },
  status: { type: DataTypes.ENUM('pending', 'verifikasi', 'diterima', 'ditolak'), defaultValue: 'pending' },
}, { tableName: 'ppdb' });
