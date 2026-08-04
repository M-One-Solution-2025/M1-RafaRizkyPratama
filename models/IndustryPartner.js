module.exports = (sequelize, DataTypes) => sequelize.define('IndustryPartner', {
  name: { type: DataTypes.STRING, allowNull: false },
  logo: { type: DataTypes.STRING, allowNull: false },
  website: { type: DataTypes.STRING },
}, { tableName: 'industry_partners' });
